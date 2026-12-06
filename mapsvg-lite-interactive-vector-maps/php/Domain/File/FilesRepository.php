<?php


namespace MapSVG;


class FilesRepository
{

	public $readFolders;
	public $writeToFolder;
	public $modelClass = 'File';
	public $fileTypes = array('svg');

	public function __construct($readFolders = null, $writeToFolder = null, $fileTypes = array('svg'))
	{
		$this->readFolders = $readFolders;
		$this->writeToFolder = $writeToFolder;
		$this->fileTypes = $fileTypes;
	}

	public function getModelClass()
	{
		return __NAMESPACE__ . '\\' . $this->modelClass;
	}

	public function newFile($data)
	{
		$class = $this->getModelClass();
		return new $class($data);
	}

	/**
	 * Get the list of all SVG files
	 *
	 * @return array List of the maps
	 */
	public function find()
	{

		$files = array();

		try {
			foreach ($this->readFolders as $folder) {
				if (is_dir($folder)) {
					foreach (new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($folder)) as $filename) {
						if (in_array(pathinfo($filename, PATHINFO_EXTENSION), $this->fileTypes)) {
							$files[] = $this->newFile(array(
								"serverPath" => $filename
							));
						}
					}
				}
			}

			sort($files);
		} catch (\InvalidArgumentException $e) {
			Logger::error("[SERVER-016] " . $e->getMessage() . " — Read more: https://mapsvg.com/docs/errors#SERVER-016");
		}

		return $files;
	}

	public function checkUploadDir()
	{
		$mapsvg_error = false;
		if (!file_exists($this->writeToFolder)) {
			if (!wp_mkdir_p($this->writeToFolder))
				$mapsvg_error = "Unable to create directory " . $this->writeToFolder . ". Is its parent directory writable by the server?";
		} else {
			if (!wp_is_writable($this->writeToFolder))
				$mapsvg_error = $this->writeToFolder . " is not writable. Please change the folder permissions.";
		}
		return $mapsvg_error;
	}

	/**
	 * Updates SVG file edits (the function is used by "Edit SVG file" mode in MapSVG)
	 * @param FileInterface $file
	 * @return FileInterface
	 * @throws \Exception
	 */
	function update($file)
	{
		$this->save($file);
		return $file;
	}


	/**
	 * Make a copy of one of the included SVG files, which are "read-only", put the copy to "uploads" folder
	 * so users could edit the SVG file.
	 * @param FileInterface $file
	 * @return FileInterface
	 * @throws \Exception
	 */
	public function copy($file)
	{
		$path = realpath((string) $file->serverPath);
		if ($path !== false && $this->hasAllowedExtension($path) && is_file($path)) {
			foreach ($this->readFolders as $folder) {
				$root = $folder ? realpath($folder) : false;
				if ($root !== false && File::isInside($path, $root)) {
					$body = file_get_contents($path);
					if ($body === false) break;
					$copy = $this->newFile(array('name' => $file->name));
					$copy->setBody($body);
					$this->createUnique($copy);
					$copy->setBody(null);
					return $copy;
				}
			}
		}
		throw new \InvalidArgumentException('Choose an existing file from the MapSVG catalog to copy.', 400);
	}

	/**
	 * Creates new SVG file
	 * @param FileInterface $file
	 * @returns FileInterface
	 */
	public function create($file)
	{
		$this->save($file);
		return $file;
	}

	/**
	 * Create an independent upload without replacing another map's SVG.
	 * Reserve the chosen filename exclusively before the Filesystem API writes it,
	 * so concurrent create-new requests cannot choose the same destination.
	 */
	public function createUnique($file)
	{
		$error = $this->checkUploadDir();
		if ($error) {
			throw new \Exception($error, 400);
		}
		$originalName = $file->name;
		$reservation = false;
		$path = '';
		for ($attempt = 0; $attempt < 100; $attempt++) {
			$name = $this->uniqueUploadName($originalName);
			$path = $this->writablePath($this->uploadPath($name));
			$reservation = @fopen($path, 'x');
			if ($reservation !== false) {
				break;
			}
			clearstatcache(true, $path);
			if (!file_exists($path)) {
				throw new \Exception('Cannot reserve a filename for the SVG upload.', 400);
			}
		}
		if ($reservation === false) {
			throw new \Exception('Cannot reserve a unique SVG filename. Please retry.', 400);
		}
		fclose($reservation);
		try {
			$file->setName($name);
			$file->setServerPath($path);
			$file->updateRelativeUrl();
			$this->save($file);
		} catch (\Throwable $error) {
			// Only this request's exclusive reservation belongs to this failed upload.
			@unlink($path);
			throw $error;
		}
		return $file;
	}

	protected function uniqueUploadName($name)
	{
		return wp_unique_filename($this->writeToFolder, $name);
	}

	private function uploadPath(string $name): string
	{
		if (basename($name) !== $name || strpos($name, '\\') !== false || strpos($name, "\0") !== false) {
			throw new \InvalidArgumentException('Invalid upload filename.', 400);
		}
		return $this->writeToFolder . DIRECTORY_SEPARATOR . $name;
	}

	private function hasAllowedExtension(string $path): bool
	{
		return in_array(strtolower(pathinfo($path, PATHINFO_EXTENSION)), $this->fileTypes, true);
	}

	protected function writablePath(string $path, bool $mustExist = false): string
	{
		$error = 'Choose a writable file in the MapSVG uploads directory.';
		if (!$this->hasAllowedExtension($path) || strpos($path, "\0") !== false) {
			throw new \InvalidArgumentException($error, 400);
		}
		clearstatcache(true);
		$root = realpath($this->writeToFolder);
		$parent = realpath(dirname($path));
		$plugin = defined('MAPSVG_PLUGIN_DIR') ? realpath(MAPSVG_PLUGIN_DIR) : false;
		if ($root === false || $parent === false || ($parent !== $root && !File::isInside($parent, $root))
			|| ($plugin !== false && ($parent === $plugin || File::isInside($parent, $plugin)))) {
			throw new \InvalidArgumentException($error, 400);
		}
		$destination = $parent . DIRECTORY_SEPARATOR . basename($path);
		$existing = realpath($destination);
		if (is_link($destination) || ($existing !== false && (!is_file($existing) || !$this->hasAllowedExtension($existing)))
			|| ($mustExist && $existing === false)) {
			throw new \InvalidArgumentException($error, 400);
		}
		return $destination;
	}

	/**
	 * @param File  $file
	 * @returns FileInterface
	 * @throws \Exception
	 */
	public function save($file)
	{
		$existing = !empty($file->serverPath);
		if (!$existing && !empty($file->relativeUrl)) {
			throw new \InvalidArgumentException('Choose an existing file in the MapSVG uploads directory.', 400);
		}

		$mapsvg_error = $this->checkUploadDir();

		if (! $mapsvg_error) {
			$path = $this->writablePath($existing ? $file->serverPath : $this->uploadPath($file->name), $existing);
			$file->setServerPath($path);
			if (!$existing) {
				$file->updateRelativeUrl();
			}

			// Initialize WP_Filesystem
			global $wp_filesystem;
			if (empty($wp_filesystem)) {
				require_once(ABSPATH . '/wp-admin/includes/file.php');
				WP_Filesystem();
			}

			// Write file using WP_Filesystem
			$res = $wp_filesystem->put_contents(
				$file->serverPath,
				$file->body,
				FS_CHMOD_FILE // Predefined WordPress constant for correct file permissions
			);

			if ($res === false) {
				throw new \Exception('Can\'t write data to the file', 400);
			}
			return $this;
		} else {
			throw new \Exception(esc_html($mapsvg_error), 400);
		}
	}

	/**
	 * @param FileInterface $file
	 * @returns FileInterface
	 * @throws \Exception
	 */
	public function upload($_file)
	{
		$mapsvg_error = $this->checkUploadDir();

		if (!$mapsvg_error) {
			if (strpos($_file['name'], '../') !== false || strpos($_file['name'], '..\\') !== false) {
				throw new \Exception('Invalid file name: path traversal detected', 400);
			}

			$fileClass = $this->getModelClass();
			$file = new $fileClass(array('serverPath' => $this->writeToFolder . DIRECTORY_SEPARATOR . $_file['name']));

			require_once(ABSPATH . 'wp-admin/includes/file.php');
			WP_Filesystem();
			global $wp_filesystem;

			// Use WordPress's file handling functions
			$copied = $wp_filesystem->copy(
				$_file['tmp_name'],
				$file->serverPath,
				true // Overwrite if exists
			);

			if ($copied) {
				return $file;
			} else {
				// START common
				throw new \Exception(esc_html__('Can\'t upload the file', 'mapsvg'), 400);
				// REPLACE
				// throw new \Exception(esc_html__('Can\'t upload the file', 'mapsvg-lite'), 400);
				// END
			}
		} else {
			throw new \Exception(esc_html($mapsvg_error), 400);
		}
	}
}
