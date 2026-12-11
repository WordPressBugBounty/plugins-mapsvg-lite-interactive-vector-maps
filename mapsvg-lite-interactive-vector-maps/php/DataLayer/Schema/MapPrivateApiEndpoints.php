<?php

declare(strict_types=1);

namespace MapSVG\DataLayer\Schema;

/** Resolve the local REST base and known routes for private map Collections. */
final class MapPrivateApiEndpoints
{
    private const SUFFIXES = array(
        'GET:index' => '',
        'GET:show' => '/[:id]',
        'GET:distinct' => '/distinct/[:fieldName]',
        'POST:create' => '',
        'PUT:update' => '/[:id]',
        'POST:import' => '/[:id]/import',
        'DELETE:delete' => '/[:id]',
        'DELETE:clear' => '',
        'DELETE:deleteOrphans' => '/orphans',
    );

    public static function repair(array $data, string $localBaseUrl): array
    {
        if (!in_array($data['type'] ?? null, array('object', 'region', 'post'), true)
            || !self::usesLocalBase($data, $localBaseUrl)) return $data;

        $data['apiBaseUrl'] = rtrim($localBaseUrl, '/');
        $kind = self::privateKind($data);
        if ($kind === null) return $data;

        foreach ($data['apiEndpoints'] as $key => $endpoint) {
            if (!is_array($endpoint) || !is_string($endpoint['url'] ?? null)) continue;
            $contract = ($endpoint['method'] ?? '') . ':' . ($endpoint['name'] ?? '');
            if (!array_key_exists($contract, self::SUFFIXES)) continue;
            if ($contract === 'DELETE:deleteOrphans' && $kind !== 'regions') continue;

            $resource = $contract === 'DELETE:deleteOrphans' ? 'collection' : $kind;
            $suffix = self::SUFFIXES[$contract];
            $pattern = '~\A(/?' . $resource . '/)' . $kind . '_(?:%MAP_ID%|[1-9][0-9]*)'
                . preg_quote($suffix, '~') . '\z~';
            $data['apiEndpoints'][$key]['url'] = preg_replace(
                $pattern, '${1}' . $data['name'] . $suffix, $endpoint['url']
            );
        }
        return $data;
    }

    public static function copy(array $data, int $sourceMapId, int $targetMapId, string $localBaseUrl): array
    {
        $kind = self::privateKind($data);
        if ($kind === null || $sourceMapId < 1 || $targetMapId < 1
            || $data['name'] !== $kind . '_' . $sourceMapId
            || !self::usesLocalBase($data, $localBaseUrl)) return $data;

        // A v8 duplicate can inherit private routes from an earlier map ID.
        $pattern = '~\A(/?(?:' . $kind . '|collection)/' . $kind . '_)[1-9][0-9]*(?=/|\?|#|\z)~';
        foreach ($data['apiEndpoints'] as $key => $endpoint) {
            if (!is_array($endpoint) || !is_string($endpoint['url'] ?? null)) continue;
            $data['apiEndpoints'][$key]['url'] = preg_replace($pattern, '${1}' . $targetMapId, $endpoint['url']);
        }
        return $data;
    }

    private static function privateKind(array $data): ?string
    {
        if (!is_array($data['apiEndpoints'] ?? null)) return null;
        $kind = ($data['type'] ?? null) === 'region' ? 'regions'
            : (($data['type'] ?? null) === 'object' ? 'objects' : null);
        if ($kind === null || !is_string($data['name'] ?? null)
            || !preg_match('/\A' . $kind . '_[1-9][0-9]*\z/', $data['name'])) return null;
        return $kind;
    }

    private static function usesLocalBase(array $data, string $localBaseUrl): bool
    {
        $base = $data['apiBaseUrl'] ?? '';
        if (!empty($data['remote']) || !is_string($base)) return false;
        if ($base === '' || rtrim($base, '/') === rtrim($localBaseUrl, '/')) return true;

        // Retained WordPress URLs can predate a domain, subdirectory or permalink change.
        parse_str((string) parse_url($base, PHP_URL_QUERY), $query);
        if (isset($query['rest_route'])) {
            return is_string($query['rest_route']) && trim($query['rest_route'], '/') === 'mapsvg/v1';
        }
        $path = parse_url($base, PHP_URL_PATH);
        return is_string($path) && preg_match('~(?:\A|/)mapsvg/v1/?\z~', $path) === 1;
    }
}
