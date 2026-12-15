<?php

namespace MapSVG;
require_once __DIR__ . '/../../Core/CodeEditorFeature.php';

/**
 * Map class.
 */
class Map extends Model implements \JsonSerializable
{

	public static $slugOne  = 'map';
	public static $slugMany = 'maps';

	/**
	 *  @var ObjectsRepository $objects Custom DB objects
	 **/
	public $objects;

	/**
	 *  @var RegionsRepository $objects Custom DB objects
	 **/
	public $regions;

	/* @var string Map title */
	public $title;

	/* @var array Map options */
	public $options;

	/* @var boolean Map optionsBroken state, when json_decode from DB failed */
	public $optionsBroken;

	/* @var string $svgFilePath Path to SVG file */
	public $svgFilePath;

	/* @var SVGFile $svgFile SVG file object instance */
	private $svgFile;

	/**
	 * @var string $svgFileLastChanged - Timestamp of the last changes in SVG file.
	 * Added as a parameter to the SVG file URL to avoid cache issues
	 */
	public $svgFileLastChanged;

	/**
	 * @var $status - defines if the map should be deleted
	 */
	public $status;

	/**
	 * @var $statusChangedAt - if status is 0 , the map will be deleted after 48 hours from this timestamp
	 */
	public $statusChangedAt;

	/* @var string $version Number of MapSVG version the map was created in */
	public $version = MAPSVG_VERSION;

	/* @var bool $renderJsonWithObjects Defines if the list of child Objects should be included in JSON */
	private $renderJsonWithObjects = false;

	/* @var bool $renderJsonWithRegions Defines if the list of child Regions should be included in JSON */
	private $renderJsonWithRegions = false;

	/* @var bool $renderJsonWithData Defines if Schema should be included in JSON */
	private $renderJsonWithSchema = false;

	public static $updater;



	public function __construct($data)
	{
		parent::__construct($data);

		if (!isset($this->optionsBroken)) {
			$this->setOptionsBroken(false);
		}
		if ($this->optionsBroken) {
			return;
		}

		if (isset($this->options['database']) && !is_array($this->options['database'])) {
			$this->setOptionsBroken(true);
			return;
		}

		if (isset($this->options['database']) && isset($this->options['database']['schemas'])) {
			if (!$this->validateSchemasStructure($this->options['database']['schemas'])) {
				// Preserve custom table bindings for repair; do not silently replace them.
				$this->setOptionsBroken(true);
				return;
			}
		}

		if (!isset($this->options['database'])) {
			$this->options['database'] = ['pagination' => ["on" => true, "perpage" => 30]];
		} else {
			// New repository objects have no ID yet. Creation assigns their private sources after insert.
			if (!isset($this->options['database']['schemas']) && (int) $this->id > 0 && !$this->hasQuerySources()) {
				foreach (['regions', 'objects'] as $role) {
					$name = $this->options['database'][$role . 'TableName'] ?? '';
					$this->options['database']['schemas'][$role]['name'] = is_string($name) && $name !== '' ? $name : $role . '_' . $this->id;
				}
			}
		}

		if (!isset($this->status)) {
			$this->setStatus(1);
		}

		// Set up title based on the file name
		if (!isset($this->title) && isset($this->options) && isset($this->options['source'])) {
			if (!isset($this->options['title']) || empty($this->options['title'])) {
				$this->options['title'] = ucwords(str_replace('-', ' ', basename($this->options['source'], '.svg')));
			}
			$this->setTitle($this->options['title']);
		}
	}

	private function hasQuerySources(): bool
	{
		if (empty($this->options['scenes'])) return false;
		foreach ($this->options['scenes'] as $page) foreach (['objects', 'regions'] as $role) {
			$id = $page['dataBindings'][$role]['queryId'] ?? null;
			if (!$id || in_array($id, ['getObjects', 'getRegions'], true)) return false;
		}
		return true;
	}

	private function validateSchemasStructure($schemas)
	{
		if (!is_array($schemas)) {
			return false;
		}

		foreach ($schemas as $schemaName => $schemaData) {
			if (!is_array($schemaData)) {
				return false;
			}

			if (isset($schemaData['apiEndpoints'])) {
				if (!is_array($schemaData['apiEndpoints'])) {
					return false;
				}
				foreach ($schemaData['apiEndpoints'] as $endpoint) {
					if (!is_array($endpoint) || !isset($endpoint['url']) || !isset($endpoint['method']) || !isset($endpoint['name'])) {
						return false;
					}
				}
			}
		}

		return true;
	}

	/** Retained v8 builtins only; current bindings derive their source from Query. */
	public function getLegacyBindingRepository(string $role)
	{
		return $role === 'regions' ? $this->getLegacyRegions() : $this->getLegacyObjects();
	}

	private function getBindingRepository(string $role)
	{
		if ($this->optionsBroken || !is_array($this->options)) return null;
		if (AppEngine::version($this->options) !== 8 && \MapSVG\DataLayer\SavedQuery\GlobalQueriesFeature::isEnabled()) {
			$pageId = \MapSVG\DataLayer\SavedQuery\PageBindingSource::defaultPageId($this->options);
			$binding = \MapSVG\DataLayer\SavedQuery\PageBindingQuery::binding($this->options, $role, $pageId);
			if (!in_array($binding['queryId'], ['getObjects', 'getRegions'], true)) {
				$source = \MapSVG\DataLayer\SavedQuery\PageBindingSource::resolve($this, $role, $binding);
				$repository = RepositoryFactory::get($source['schema']->name);
				if ($role === 'regions' && $repository && method_exists($repository, 'setPrefix')) $repository->setPrefix($this->options['regionPrefix'] ?? '');
				return $repository;
			}
		}
		return $this->getLegacyBindingRepository($role);
	}

	public function getRegions() { return $this->getBindingRepository('regions'); }
	public function getObjects() { return $this->getBindingRepository('objects'); }

	private function getLegacyRegions()
	{
		if ($this->optionsBroken || !is_array($this->options)) {
			return null;
		}

		if (!$this->regions) {
			if (isset($this->options['database']) && isset($this->options['database']['schemas']) && isset($this->options['database']['schemas']["regions"]) && isset($this->options['database']['schemas']["regions"]["name"])) {

				/**
				 * @var RegionsRepository
				 */
				$this->regions = RepositoryFactory::get($this->options['database']['schemas']["regions"]["name"]);
			} else {
				$regionsTableName = !empty($this->options['database']['regionsTableName']) ? $this->options['database']['regionsTableName'] : "regions_" . $this->id;
				if ($regionsTableName) {
					$this->regions = RepositoryFactory::get($regionsTableName);
				}
			}

			if ($this->regions) {
				if (isset($this->options["regionPrefix"]) && strlen($this->options["regionPrefix"])) {
					$this->regions->setPrefix($this->options["regionPrefix"]);
				}
			}
		}

		return $this->regions;
	}

	private function getLegacyObjects()
	{
		if ($this->optionsBroken || !is_array($this->options)) {
			return null;
		}

		if (!$this->objects) {
			if (isset($this->options['database']) && isset($this->options['database']['schemas']) && isset($this->options['database']["schemas"]["objects"]) && isset($this->options['database']["schemas"]["objects"]["name"])) {
				/**
				 * @var ObjectsRepository|RemoteRepository
				 */
				$this->objects = RepositoryFactory::get($this->options['database']['schemas']["objects"]["name"]);
			} else {
				$objectsTableName = isset($this->options['database']) && isset($this->options['database']['objectsTableName']) ? $this->options['database']['objectsTableName'] : "objects_" . $this->id;
				if ($objectsTableName) {
					$this->objects = RepositoryFactory::get($objectsTableName);
				}
			}
		}


		return $this->objects;
	}

	/**
	 * Returns map essential data
	 * @return array
	 */
	public function getData()
	{
		$data = array(
			'id' => $this->id,
			'title' => $this->title,
			'options' => $this->options,
			'svgFilePath' => $this->svgFilePath,
			'svgFileLastChanged' => $this->svgFileLastChanged,
			'version' => $this->version,
			'status' => $this->status,
			'statusChangedAt' => $this->statusChangedAt
		);
		if ($this->optionsBroken) {
			$data['optionsBroken'] = true;
		}
		return $data;
	}
	public function setStatus($status)
	{
		$this->status = $status;
		$this->setStatusChangedAt();
	}

	public function setStatusChangedAt()
	{
		$this->statusChangedAt = gmdate('Y-m-d H:i:s');
	}

	/**
	 * Defines data that should be passed to json_encode()
	 * @return mixed
	 */
	#[\ReturnTypeWillChange]
	public function jsonSerialize()
	{

		$response = new \stdClass();

		$data = $this->getData();

		if (isset($data['optionsBroken']) || !is_array($data['options'])) {
			return $data;
		}

		$data['options']['id'] = $this->id;
		$data['options']['version'] = $this->version;
		$data['options']['woocommerce'] = WooCommerceIntegration::isActive();

		return $data;
	}

	/**
	 * Defines whether JSON should contain Regions/Objects arrays
	 */
	public function withObjects()
	{
		$this->renderJsonWithObjects = true;
	}

	/**
	 * Defines whether JSON should contain Regions/Objects arrays
	 */
	public function withRegions()
	{
		$this->renderJsonWithRegions = true;
	}

	/**
	 * Defines whether JSON should contain Schema
	 */
	public function withSchema()
	{
		$this->renderJsonWithSchema = true;
	}

	/**
	 * Sets map title
	 * @param string|null $title
	 */
	public function setTitle($title = null)
	{
		$this->title = $title;
	}

	/**
	 * Sets SVG file path and loads its "modified" timestamp
	 * @param string|null $svgFilePath
	 */
	public function setSvgFilePath($svgFilePath = null)
	{
		if ($this->svgFilePath !== $svgFilePath) {
			$this->svgFilePath = $svgFilePath;
			try {
				$this->svgFile = new SVGFile(array('relativeUrl' => $this->svgFilePath));
				$this->setSvgFileLastChanged($this->svgFile->lastChanged());
			} catch (\Throwable $e) {
				$this->setSvgFileLastChanged(0);
			}
		}
	}

	/**
	 * Sets the timestamp of the last changes in the file
	 * @param string|null $svgFileLastChanged
	 */
	public function setSvgFileLastChanged($svgFileLastChanged = null)
	{
		$this->svgFileLastChanged = (int)$svgFileLastChanged;
	}

	/**
	 * Sets map ID
	 * @param int|string $id
	 */
	public function setId($id = 0)
	{
		$this->id = (int)$id;
	}

	/**
	 * Sets map options broken state
	 * @param $options
	 */
	public function setOptionsBroken($value)
	{
		$this->optionsBroken = $value;
	}
	/**
	 * Sanitize loadingText on write.
	 * Users with unfiltered_html may store limited HTML (no JS); others get plain text.
	 *
	 * @param mixed $text
	 * @return string
	 */
	public static function sanitizeLoadingText($text)
	{
		if (!is_string($text)) {
			return '';
		}
		if (current_user_can('unfiltered_html')) {
			return wp_kses_post($text);
		}
		return sanitize_text_field($text);
	}

	/**
	 * Sanitize loadingText for output / in-memory use (safe HTML, no JS).
	 *
	 * @param mixed $text
	 * @return string
	 */
	public static function sanitizeLoadingTextForOutput($text)
	{
		if (!is_string($text)) {
			return '';
		}
		// Keep the same formatting elements as the browser preloader.
		return wp_kses($text, array_fill_keys(['b', 'br', 'code', 'em', 'i', 's', 'small', 'span', 'strong', 'sub', 'sup', 'u'], []));
	}

	/**
	 * Sanitize explicit UI text paths and the existing loadingText HTML policy.
	 *
	 * @param array $options
	 * @return array
	 */
	public static function sanitizeOptionsForWrite(array $options)
	{
		if (isset($options['loadingText'])) {
			$options['loadingText'] = self::sanitizeLoadingText($options['loadingText']);
		}
		// Explicit UI text paths. Templates, code, identifiers and option values are not text labels.
		$paths = [
			'title', 'database.pagination.prev', 'database.pagination.next',
			'layersControl.label', 'floorsControl.label', 'groups.*.title', 'floors.*.title',
			'mobileView.labelMap', 'mobileView.labelList', 'mobileView.labelClose',
			'filters.showButtonText', 'filters.clearButtonText', 'filters.searchButtonText',
			'menu.searchPlaceholder', 'menu.noResultsText', 'regionStatuses.*.label',
			'regionDataRules.rows.*.label', 'regionDataRules.legend.title',
			'regionDataRules.legend.text', 'regionDataRules.legend.description',
			'regionDataRules.legend.lowLabel', 'regionDataRules.legend.highLabel', 'regionDataRules.exceptions.*.label',
			'markerDataRules.rows.*.label',
			'choropleth.labels.low', 'choropleth.labels.high',
			'choropleth.coloring.gradient.labels.low', 'choropleth.coloring.gradient.labels.high',
			'choropleth.coloring.noData.description', 'choropleth.coloring.palette.outOfRange.description',
			'choropleth.coloring.palette.colors.*.description',
			'choropleth.coloring.legend.title', 'choropleth.coloring.legend.text', 'choropleth.coloring.legend.description',
		];
		foreach (['label', 'help', 'placeholder', 'checkboxLabel', 'distanceUnitsLabel', 'fromLabel', 'addressFieldPlaceholder', 'showButtonText'] as $field) {
			$paths[] = 'filtersSchema.*.' . $field;
		}
		$paths[] = 'filtersSchema.*.options.*.label';
		$paths[] = 'filtersSchema.*.options.*.options.*.label';
		$paths[] = 'filtersSchema.*.optionsDict.*.label';
		$paths[] = 'filtersSchema.*.optionsDict.*.options.*.label';
		// Some elements keep scalar labels in optionsDict; object choices retain their flags.
		self::sanitizeTextPath($options, ['filtersSchema', '*', 'optionsDict', '*'], true);
		foreach ($paths as $path) {
			self::sanitizeTextPath($options, explode('.', $path));
		}
		return $options;
	}

	private static function sanitizeTextPath(&$data, array $path, bool $scalarOnly = false)
	{
		$key = array_shift($path);
		$isObject = $data instanceof \stdClass;
		if ($isObject) $data = clone $data;
		$values = $isObject ? get_object_vars($data) : $data;
		$keys = $key === '*' ? array_keys($values) : [$key];
		foreach ($keys as $name) {
			if (!array_key_exists($name, $values)) {
				continue;
			}
			if ($isObject) $value =& $data->{$name};
			else $value =& $data[$name];
			if (!$path) {
				if (!$scalarOnly || is_scalar($value)) $value = is_scalar($value) ? sanitize_text_field((string)$value) : '';
			} elseif (is_array($value) || $value instanceof \stdClass) {
				self::sanitizeTextPath($value, $path, $scalarOnly);
			}
		}
	}

	/** Authorize submitted code, preserving stored hooks when an ordinary save omits them. */
	public static function prepareOptionsForWrite(array $options, array $previous = [])
	{
		if (!\MapSVG\Core\CodeEditorFeature::isEnabled()) {
			// Legacy updates may omit code sections; omission cannot erase stored paid code.
			foreach (['css', 'templates'] as $key) {
				if (!array_key_exists($key, $options) && array_key_exists($key, $previous)) $options[$key] = $previous[$key];
			}
		}
		if (!current_user_can('unfiltered_html') || !\MapSVG\Core\JavascriptFeature::isEnabled()) {
			foreach (AppCodePolicy::HOOKS as $key) {
				if (array_key_exists($key, $options) && $options[$key] !== ($previous[$key] ?? null) && !self::isEmptyCode($options[$key])) {
					AppCodePolicy::assertUnchanged($options, $previous);
				}
				if (array_key_exists($key, $previous)) {
					$options[$key] = $previous[$key];
				} else {
					unset($options[$key]);
				}
			}
			// Legacy runtime normalizes string templates into {html, css, js} entries.
			// Omitted/empty JS must preserve the stored callback, like top-level hooks.
			if (!array_key_exists('templates', $options) && isset($previous['templates'])) {
				$options['templates'] = $previous['templates'];
			}
			if (isset($options['templates']) && is_array($options['templates'])) {
				foreach ($options['templates'] as $name => &$template) {
					$old = (array) ($previous['templates'][$name] ?? []);
					if (is_string($template) && isset($old['js'])) $template = ['html' => $template];
					if (!is_array($template)) continue;
					if (!array_key_exists('js', $template) || self::isEmptyCode($template['js'])) {
						if (array_key_exists('js', $old)) $template['js'] = $old['js'];
						else unset($template['js']);
					}
				}
				unset($template);
			}
		}
		AppCodePolicy::assertUnchanged($options, $previous);
		return self::sanitizeOptionsForWrite($options);
	}

	private static function isEmptyCode($value)
	{
		if (is_array($value)) {
			foreach ($value as $code) {
				if (!self::isEmptyCode($code)) return false;
			}
			return true;
		}
		return $value === null || $value === '';
	}

	/**
	 * Sets map options
	 * @param $options
	 */
	public function setOptions($options)
	{
		if (is_string($options)) {
			$decoded = self::fixJsonOptions($options);
			if (!is_array($decoded)) {
				$this->setOptionsBroken(true);
				return;
			}
			$options = $decoded;
		}

		if (!is_array($options)) {
			$this->setOptionsBroken(true);
			return;
		}

		if (isset($options['loadingText'])) {
			$options['loadingText'] = self::sanitizeLoadingTextForOutput($options['loadingText']);
		}

		$this->options = $options;

		if (isset($this->options['source']) && is_string($this->options['source']) && $this->options['source'] !== '') {
			$this->setOptionsBroken(false);
			$this->setSvgFilePath($this->options['source']);
			return;
		}

		$this->setOptionsBroken(true);
	}

	public static function fixJsonOptions($options)
	{
		if (is_string($options)) {
			$tryDecode = json_decode($options, true);
			if (!$tryDecode) {
				require_once MAPSVG_PLUGIN_DIR . '/php/Core/JsToJson.php';
				$tryDecode = \MapSVG\JsToJson::convertToJson($options);
				$tryDecode = json_decode($tryDecode, true);
			}
			if ($tryDecode) {
				return $tryDecode;
			} else {
				return $options;
			}
		}
		return $options;
	}

	/**
	 * Sets the version number of MapSVG the map was created in
	 * @param $options
	 */
	public function setVersion($version)
	{
		$this->version = $version;
	}


	/**
	 * Parses an SVG file, gets all SVG objects that must be added to the "Regions" table
	 * and updates "regions" table in the database.
	 *
	 * Region IDs present in MySQL but missing from the SVG are marked orphaned=1
	 * (not deleted) so customers can migrate custom field data manually.
	 *
	 * @param string $prefix If prefix is provided, only SVG objects with the provided prefix get into the "Regions" list
	 * @param bool|null $updateTitles
	 * @return array{orphanedMarked: int, orphanedRestored: int, inserted: int, orphanedCount: int}
	 * @throws \Exception
	 */
	function setRegionsTable($prefix = '', $updateTitles = null, $regionsRepo = null)
	{
		$regionsRepo = $regionsRepo ?? $this->getRegions();
		$regionsSchema = $regionsRepo->getSchema();
		// SVG sync targets the schema with bindings.svg (legacy: type === region).
		if (!$regionsSchema->hasSvgBinding()) {
			Logger::error(
				'[SERVER-016] Regions schema is not SVG-bound: ' .
				($regionsSchema->name ?? '') .
				' — Read more: https://mapsvg.com/docs/errors#SERVER-016'
			);
		} elseif (!$regionsSchema->hasExplicitSvgBinding()) {
			$regionsSchema->ensureSvgBinding();
			$schemasRepo = RepositoryFactory::get('schema');
			if ($schemasRepo) {
				$schemasRepo->update($regionsSchema, true);
			}
		}

		// Convert related URL of the file to absolute server path
		if (strpos($this->svgFilePath, basename(WP_CONTENT_DIR)) !== false) {
			list($junk, $fileServerPath) = explode(basename(WP_CONTENT_DIR), $this->svgFilePath);
			$fileServerPath = WP_CONTENT_DIR . $fileServerPath;
		} else {
			list($junk, $fileServerPath) = explode(basename(MAPSVG_UPLOADS_DIR), $this->svgFilePath);
			$fileServerPath = MAPSVG_UPLOADS_DIR . $fileServerPath;
		}

		if (file_exists($fileServerPath)) {
			libxml_use_internal_errors(true);
			$svgFile = simplexml_load_file($fileServerPath);
			if ($svgFile === false) {
				$errors = libxml_get_errors();
				libxml_clear_errors();
				$errorMessages = array_map(function ($error) {
					return $error->message;
				}, $errors);
				$errorString = implode(', ', $errorMessages);
				Logger::error("[SERVER-014] Failed to load SVG file: $fileServerPath. Errors: $errorString — Read more: https://mapsvg.com/docs/errors#SERVER-014");
				throw new \Exception('Failed to load SVG file: ' . esc_html($errorString), 500);
			}
		} else {
			Logger::error("[SERVER-015] SVG file does not exist: $fileServerPath — Read more: https://mapsvg.com/docs/errors#SERVER-015");
			throw new \Exception('File does not exist: ' . esc_html($fileServerPath), 404);
		}

		// The following list of SVG objects can be converted to Regions
		$allowed_objects = array(null, 'path', 'ellipse', 'rect', 'circle', 'polygon', 'polyline');

		$namespaces = $svgFile->getDocNamespaces();
		$svgFile->registerXPathNamespace('_ns', $namespaces['']);

		$regions = array();
		$regionIdsFromSvg = array();
		$regionTitlesFromSvg = array();
		$regions_assoc = array();

		$db_types = $regionsSchema->getFieldTypes();
		$db_types = array_flip($db_types);

		$status_field = isset($db_types['status']);

		// Parse the SVG file, find objects that can be converted to Regions
		while ($obj = next($allowed_objects)) {
			$nodes = $svgFile->xpath('//_ns:' . $obj);

			if (!empty($nodes)) {
				foreach ($nodes as $o) {
					// Match the runtime's SVG-owned region opt-out; keep the shape in the file.
					if (in_array(strtolower(trim((string) $o['data-mapsvg-region-exclude'])), array('true', '1'), true)) {
						continue;
					}

					if (isset($o['id']) && !empty($o['id'])) {

						// Skip the node if it's inside of the <defs></defs> tag
						$defs = $svgFile->xpath('//_ns:' . $obj . '[@id="' . $o['id'] . '"]/ancestor::_ns:defs');
						if (!empty($defs)) {
							continue;
						}



						if (!$prefix || ($prefix && strpos($o['id'], $prefix) === 0)) {
							$rid = (string)$o['id'];
							$title              		 = isset($o['title']) && !empty($o['title']) ? (string)$o['title'] : '';
							$regions[]          		 = "('" . esc_sql($rid) . "','" . esc_sql($title) . "'" . ($status_field ? ",1" : "") . ")";
							$region             		 = array('id' => $rid, 'title' => $title);
							$regionsFromSvg[]    	 	 = $region;
							$regionIdsFromSvg[]      = $rid;
							$regionTitlesFromSvg[]   = $title;
							$regions_assoc[$rid]     = $title;
						}
					}
				}
			}
		}

		sort($regionIdsFromSvg);
		sort($regionTitlesFromSvg);

		// Compare SVG regions to DB (including already orphaned rows)
		$resp = $regionsRepo->find(new Query(array(
			'perpage' => 0,
			'filters' => array('includeOrphans' => 1),
		)));
		$regionsFromDb = $resp["items"];
		$regionIdsFromDb = array();
		$regionTitlesFromDb = array();

		foreach ($regionsFromDb as $region) {
			$regionIdsFromDb[] = $region->id;
			$regionTitlesFromDb[] = isset($region->title) ? $region->title : '';
		}

		sort($regionIdsFromDb);
		sort($regionTitlesFromDb);

		$diff = RegionSvgDiff::diff($regionIdsFromDb, $regionIdsFromSvg);

		// DB-only IDs → keep rows, mark as orphaned (no hard delete)
		$newlyMarked = 0;
		if (!empty($diff['toOrphan'])) {
			foreach ($regionsFromDb as $region) {
				if (in_array((string) $region->id, $diff['toOrphan'], true) && empty($region->orphaned)) {
					$newlyMarked++;
				}
			}
			$regionsRepo->setOrphanedByIds($diff['toOrphan'], 1);
		}

		// IDs present in both that were orphaned → clear flag (region returned in SVG)
		$toRestore = array();
		foreach ($regionsFromDb as $region) {
			if (!empty($region->orphaned) && in_array((string) $region->id, $diff['toRestore'], true)) {
				$toRestore[] = (string) $region->id;
			}
		}
		if (!empty($toRestore)) {
			$regionsRepo->setOrphanedByIds($toRestore, 0);
		}

		// SVG-only IDs → insert
		$uniqueSvgRegions = [];
		$uniqueSvgRegionsTitles = [];
		if (!empty($diff['toInsert'])) {
			$regionsFromSvg = isset($regionsFromSvg) ? $regionsFromSvg : array();
			foreach ($regionsFromSvg as $regionFromSvg) {
				if (in_array($regionFromSvg['id'], $diff['toInsert'], true)) {
					$regionFromSvg['orphaned'] = 0;
					$uniqueSvgRegions[] = $regionFromSvg;
					$uniqueSvgRegionsTitles[] = $regionFromSvg['title'];
				}
			}
			if (!empty($uniqueSvgRegions)) {
				$regionsRepo->createOrUpdateAll($uniqueSvgRegions);
			}
		}

		// If some titles have changed in the SVG file then update corresponding Regions in the database
		$currentRegionTitlesFromDb = array_merge($regionTitlesFromDb, $uniqueSvgRegionsTitles);
		sort($currentRegionTitlesFromDb);

		$changedRegionTitles = array_diff($regionTitlesFromSvg, $currentRegionTitlesFromDb);

		if ((!empty($changedRegionTitles)) && ($updateTitles === true)) {
			$changedRegions = [];
			$regionsFromSvg = isset($regionsFromSvg) ? $regionsFromSvg : array();
			foreach ($regionsFromSvg as $regionFromSvg) {
				if (in_array($regionFromSvg['title'], $changedRegionTitles)) {
					$changedRegions[] = $regionFromSvg;
				}
			}

			$regionsRepo->createOrUpdateAll($changedRegions);
		}

		return array(
			'orphanedMarked'   => $newlyMarked,
			'orphanedRestored' => count($toRestore),
			'inserted'         => count($diff['toInsert']),
			'orphanedCount'    => $regionsRepo->countOrphaned(),
		);
	}

	/**
	 * Scans $this->templates for shortcode usages and returns an array of unique shortcode names.
	 * Matches patterns like:
	 *   {{shortcode "[shortcodeName ...]"}}
	 *   {{shortcode_inline '[shortcodeName ...]'}}
	 *   {{shortcode `[...]`}}
	 * Handles single, double, or backtick quotes and variable whitespace.
	 *
	 * @return array
	 */
	public function getShortcodeNamesFromTemplates()
	{
		$shortcodeNames = [];
		if (!isset($this->options['templates']) || !is_array($this->options['templates'])) {
			return $shortcodeNames;
		}
		$pattern = '/\{\{\s*(shortcode|shortcode_inline)\s+([\"\'`])\s*\[\s*([a-zA-Z0-9_\-]+)\b.*?\]\s*\2\s*\}\}/s';
		foreach ($this->options['templates'] as $template) {
			if (!is_string($template)) {
				continue;
			}
			if (preg_match_all($pattern, $template, $matches)) {
				foreach ($matches[3] as $shortcodeName) {
					$shortcodeNames[] = $shortcodeName;
				}
			}
		}
		return array_values(array_unique($shortcodeNames));
	}
}
