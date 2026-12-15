<?php

namespace MapSVG;

use enshrined\svgSanitize\Sanitizer;

class SVGFile extends File
{
	public function __construct($file)
	{
		if (!is_array($file)) {
			throw new \Exception('Invalid file data', 400);
		}

		// Check for path traversal / extension on existing file references
		if (isset($file['relativeUrl'])) {
			$relativePath = $file['relativeUrl'];
			if (!is_string($relativePath) || strpos($relativePath, "\0") !== false) {
				throw new \InvalidArgumentException('Invalid SVG file path.', 400);
			}
			$this->assertSvgFileName(basename($relativePath));
		}

		parent::__construct($file);
	}

	/** Read only PHP's actual multipart upload, optionally for an existing source. */
	public static function fromUpload(array $upload, ?string $source = null): self
	{
		$name = $upload['name'] ?? null;
		$type = $upload['type'] ?? '';
		$path = $upload['tmp_name'] ?? null;
		if (!is_string($path) || !is_string($name) || ($upload['error'] ?? null) !== UPLOAD_ERR_OK
			|| !is_uploaded_file($path)) {
			throw new \InvalidArgumentException('Choose an SVG file that uploaded successfully.', 400);
		}
		if (!is_string($type) || !in_array(strtolower($type), ['', 'image/svg+xml', 'text/xml', 'application/xml'], true)) {
			throw new \InvalidArgumentException('Invalid file type: only SVG files are allowed', 400);
		}
		$file = new self(['relativeUrl' => $source, 'name' => sanitize_file_name($name)]);
		$file->assertSvgFileName($name);
		$file->assertSvgFileName($file->name);
		$body = file_get_contents($path);
		$document = new \DOMDocument();
		// Legacy SVGs can declare a DTD. Do not load or substitute external entities.
		if ($body === false || $body === '' || !$document->loadXML($body, LIBXML_NONET | LIBXML_NOERROR | LIBXML_NOWARNING)
			|| $document->documentElement->localName !== 'svg'
			|| $document->documentElement->namespaceURI !== 'http://www.w3.org/2000/svg') {
			throw new \InvalidArgumentException('The file is not a valid SVG document.', 400);
		}
		$file->setBody($body);
		return $file;
	}

	public function convertUrlToServerPath($url)
	{
		$path = parent::convertUrlToServerPath($url);
		return strtolower(pathinfo($path, PATHINFO_EXTENSION)) === 'svg' ? $path : '';
	}

	/**
	 * Require a safe .svg basename (blocks .php, .htaccess, etc.).
	 *
	 * @param string $fileName
	 * @throws \Exception
	 */
	private function assertSvgFileName(string $fileName): void
	{
		$fileName = str_replace("\0", '', $fileName);
		$base = basename($fileName);
		$baseLower = strtolower($base);

		if ($base === '' || $baseLower === '.htaccess' || $baseLower === 'htaccess') {
			throw new \Exception('Invalid file type: only SVG files are allowed', 400);
		}

		if (strtolower(pathinfo($base, PATHINFO_EXTENSION)) !== 'svg') {
			throw new \Exception('Invalid file type: only SVG files are allowed', 400);
		}
	}

	/**
	 * File mtime used as the SVG URL cache-buster.
	 *
	 * Clears PHP's stat cache so a write in this same request is visible.
	 *
	 * @return int
	 */
	public function lastChanged(): int
	{
		if (!empty($this->serverPath) && file_exists($this->serverPath)) {
			clearstatcache(true, $this->serverPath);
			return (int) filemtime($this->serverPath);
		}
		return 0;
	}

	/**
	 * Integer SVG revision, compatible with the existing timestamp column.
	 * Advance beyond the previous acknowledged revision even if mtime/time are unchanged.
	 *
	 * @return int
	 */
	public function cacheBuster(int $previous = 0): int
	{
		return max($this->lastChanged(), time(), $previous + 1);
	}

	/**
	 *  Remove all <script>...</script> tags (case-insensitive, multiline, greedy)
	 **/
	public function maybeSanitize($canHaveScripts = false)
	{
		if (!$canHaveScripts) {
			$this->body = self::sanitize($this->body);
		}

		return $this;
	}

	public static function sanitize($body)
	{
		if (isset($body)) {
			// Geographic calibration is non-executable metadata outside the vendor whitelist.
			// Keep only four finite numeric coordinates; all other attributes still use its policy.
			$geoViewBox = self::validatedGeoViewBox((string) $body);
			$sanitizer = new Sanitizer();
			$body = $sanitizer->sanitize($body);
			if (!$body) {
				throw new \Exception('SVG file sanitization failed', 400);
			}
			if ($geoViewBox !== null) {
				$document = new \DOMDocument();
				if ($document->loadXML($body, LIBXML_NONET) && $document->documentElement) {
					$document->documentElement->setAttributeNS('http://www.w3.org/2000/xmlns/', 'xmlns:mapsvg', 'http://mapsvg.com');
					$document->documentElement->setAttribute('mapsvg:geoViewBox', $geoViewBox);
					$body = $document->saveXML();
				}
			}
		}
		return $body;
	}
	private static function validatedGeoViewBox(string $body): ?string
	{
		if (strpos($body, 'geoViewBox') === false || preg_match('/<!\s*(?:DOCTYPE|ENTITY)\b/i', $body)) return null;
		$previous = libxml_use_internal_errors(true);
		try {
			$document = new \DOMDocument();
			if (!$document->loadXML($body, LIBXML_NONET) || !$document->documentElement
				|| $document->documentElement->namespaceURI !== 'http://www.w3.org/2000/svg'
				|| $document->documentElement->localName !== 'svg') return null;
			$value = $document->documentElement->getAttributeNS('http://mapsvg.com', 'geoViewBox');
			$parts = preg_split('/[\s,]+/', trim($value));
			if (count($parts) !== 4) return null;
			foreach ($parts as $part) if (!is_numeric($part) || !is_finite((float) $part)) return null;
			return implode(' ', $parts);
		} finally {
			libxml_clear_errors();
			libxml_use_internal_errors($previous);
		}
	}

}
