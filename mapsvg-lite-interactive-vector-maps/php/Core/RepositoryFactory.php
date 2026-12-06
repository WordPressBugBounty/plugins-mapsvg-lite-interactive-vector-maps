<?php

namespace MapSVG;

/**
 * Map Controller Class
 * @package MapSVG
 */
class RepositoryFactory
{
  private const INTERNAL_SCHEMA_NAMES = ['map', 'schema', 'token', 'log', 'postType', 'import_settings'];
  private const INTERNAL_TABLE_NAMES = [
    'maps', 'tokens', 'settings', 'logs', 'r2o', 'data_to_maps',
    'import_logs', 'geocoding_cache', 'saved_queries', 'query_folders', 'swap_journal',
    'map_drafts', 'map_versions', 'map_live_versions', 'svg_assets', 'svg_asset_revisions',
    'ai_chats', 'ai_messages',
  ];

  /** Reserved repositories are available to server code, never through collection REST routes. */
  public static function isInternalSchemaName(string $name): bool
  {
    foreach (array_merge(self::INTERNAL_SCHEMA_NAMES, self::INTERNAL_TABLE_NAMES) as $reserved) {
      if (strcasecmp($name, $reserved) === 0) return true;
    }
    return false;
  }

  /**
   * @var Schema
   */
  public $schema;

  public function __construct() {}

  public static function get($schemaName)
  {
    $schema = null;
    if (in_array($schemaName, self::INTERNAL_SCHEMA_NAMES, true)) {
      $schema = static::getDefaultSchema($schemaName);
    } else {
      $schema = static::loadSchema($schemaName);
    }

    if (!$schema) {
      return null;
    }

    return static::getRepo($schema);
  }

  /**
   * @param schemaNameOrObject string|Schema
   */
  public static function create($schemaNameOrObject)
  {
    $schema = null;
    if (is_string($schemaNameOrObject)) {
      $schema = static::getDefaultSchema($schemaNameOrObject);
      $schema->name = $schemaNameOrObject;
    } elseif (is_array($schemaNameOrObject) || is_object($schemaNameOrObject)) {
      $schema = $schemaNameOrObject;
    }

    $repo = static::getRepoForSchema("schema");
    $schemaInDb = $repo->findByName($schema->name);
    // Catalog writes clone their input. Repositories must use the persisted
    // schema (including its ID and existing fields), never the default template.
    $schema = $schemaInDb ?: $repo->create($schema);

    return static::getRepo($schema);
  }

  private static function getRepo($schema)
  {
    if (!is_object($schema)) {
      return null;
    }



    if ($schema->remote) {
      // START data_source_api
      return new RemoteRepository($schema);
      // REPLACE
      // throw new \Error("Remote repository is unavaiable in Lite version");
      // END
    } else {
      $extension = apply_filters('mapsvg_repository_for_schema', null, $schema);
      if ($extension !== null) return $extension;
      $name = $schema->objectNameSingular;

      switch ($name) {
        case "schema":
          $repo = new SchemaRepository($schema);
          break;
        case "map":
          $repo = new MapsRepository($schema);
          break;
        case "region":
          $repo = new RegionsRepository($schema);
          break;
        // START debug  
        case "log":
          $repo = new LogsRepository($schema);
          break;
        // END
        // START tokens
        case "token":
          $repo = new TokenRepository($schema);
          break;
        // END
        case "postType":

          $repo = new PostTypesRepository($schema);
          break;
        case "object":
        default:
          $repo = new ObjectsRepository($schema);
          break;
      }
      return $repo;
    }
  }

  /**
   * Loads Entity table schema
   * @param Schema|string
   * @return Schema|null
   */
  public static function loadSchema($schemaNameOrObject)
  {
    $schema = null;
    if (is_string($schemaNameOrObject)) {
      /**
       * @var SchemaRepository
       */
      $schemaRepo = static::getRepoForSchema("schema");
      $schema = $schemaRepo->findByName($schemaNameOrObject);
    } else {
      $schema = new Schema($schemaNameOrObject);
    }

    return $schema;
  }

  private static function getRepoForSchema($schemaName)
  {
    $schema = static::getDefaultSchema($schemaName);
    return static::getRepo($schema);
  }

  /**
   * Reads the default schema from .json file which should be present in the same folder where
   * repository class is located
   *
   * @param Schema | string $name
   * @return \Mapsvg\Schema
   * @throws \ReflectionException
   */
  public static function getDefaultSchema($name, $schemaType = "")
  {
    $schemaType = $schemaType ? $schemaType : Schema::getTypeByName($name);

    $reflector = new \ReflectionClass(get_called_class());
    $filename = $reflector->getFileName();
    $dir = dirname($filename);
    $schema_file = $dir . '/schema/' . $schemaType . '.json';

    require_once(ABSPATH . 'wp-admin/includes/file.php');
    WP_Filesystem();
    global $wp_filesystem;

    if (!$wp_filesystem->exists($schema_file)) {
      throw new \Exception("Schema file not found: " . esc_html($schema_file));
    }

    $fileContents = $wp_filesystem->get_contents($schema_file);
    if ($fileContents === false) {
      throw new \Exception("Failed to read schema file");
    }

    $fileContents = str_replace("%name%", $name, $fileContents);
    $schemaJSON = json_decode($fileContents, true);
    if (!$schemaJSON) {
      throw new \Exception("Invalid JSON in schema file: " . esc_html($schema_file));
    }

    return static::materializeDefaultSchema($schemaJSON, $name);
  }

  private static function materializeDefaultSchema(array $definition, string $name): Schema
  {
    // Type inference generates endpoints from name during construction. The
    // private collection's concrete name must precede that inference.
    if (is_string($definition['name'] ?? null)
      && strpos($definition['name'], '%MAP_ID%') !== false) {
      $definition['name'] = $name;
    }
    return new Schema($definition);
  }
}
