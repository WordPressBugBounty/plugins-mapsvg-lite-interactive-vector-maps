<?php

declare(strict_types=1);

namespace MapSVG\DataLayer\Post;

/** Field projection shared by Page, Collection and legacy linked-post reads. */
final class LinkedPostFields
{
    private const RESERVED = ['post_password' => true, 'meta' => true, 'acf' => true, 'metabox' => true];

    /** A formatter can return a fresh post or array. Reapply the same fields before caching. */
    public static function apply($post, array $fields)
    {
        if (is_array($post)) {
            return array_diff_key($post, self::RESERVED) + $fields;
        }
        if (is_object($post)) {
            foreach (array_diff_key(self::RESERVED, $fields) as $name => $_) {
                unset($post->{$name});
            }
            foreach ($fields as $name => $values) {
                $post->{$name} = $values;
            }
        }
        return $post;
    }

    public static function load(int $id, string $postType): array
    {
        // Site protection filters and provider lookups may also check the viewer.
        $viewer = get_current_user_id();
        try {
            if ($viewer) {
                wp_set_current_user(0);
            }
            return self::guestFields($id, $postType);
        } finally {
            if (get_current_user_id() !== $viewer) {
                wp_set_current_user($viewer);
            }
        }
    }

    private static function guestFields(int $id, string $postType): array
    {
        $acf = function_exists('get_field_object');
        $mb = function_exists('rwmb_get_object_fields') && function_exists('rwmb_get_value');
        $boxFields = $mb ? (array) rwmb_get_object_fields($id) : [];
        $registered = self::registeredMeta($id, $postType, $boxFields);

        $groups = [];
        if ($registered) {
            $groups[] = 'meta';
        }
        if ($acf && function_exists('acf_get_setting') && acf_get_setting('rest_api_enabled')) {
            $groups[] = 'acf';
        }
        if ($boxFields) {
            $groups[] = 'meta_box';
        }
        $rest = PublicPostRestFields::read($id, $postType, $groups);

        // Keep the MapSVG storage key and list shape, including a single array
        // value. Never replace a prepared REST value with its raw database value.
        $meta = [];
        $values = (array) ($rest['meta'] ?? []);
        foreach ($registered as $key => $args) {
            $name = $args['name'];
            if (array_key_exists($name, $values)) {
                $meta[$key] = $args['single'] ? [$values[$name]] : (array) $values[$name];
            }
        }
        $fields = [];
        $fields['meta'] = self::select($meta, 'mapsvg_public_post_meta_keys', $postType, $id,
            static function ($key) use ($id) {
                $values = get_post_meta($id, $key, false);
                return is_array($values) && $values ? array_values($values) : null;
            });

        if ($acf) {
            $fields['acf'] = self::select((array) ($rest['acf'] ?? []), 'mapsvg_public_post_acf_fields', $postType, $id,
                static function ($key) use ($id) {
                    $field = get_field_object($key, $id);
                    return ($field['name'] ?? null) === $key ? ($field['value'] ?? null) : null;
                });
        }
        if ($mb) {
            $visible = array_filter($boxFields, static fn ($field) => empty($field['hide_from_rest']));
            $values = array_intersect_key((array) ($rest['meta_box'] ?? []), $visible);
            $fields['metabox'] = self::select($values, 'mapsvg_public_post_metabox_fields', $postType, $id,
                static fn ($key) => isset($boxFields[$key]) ? rwmb_get_value($key, [], $id) : null);
        }

        return array_map([self::class, 'fieldValue'], $fields);
    }

    /** WordPress merges global registrations with post-type overrides. */
    private static function registeredMeta(int $id, string $type, array $boxFields): array
    {
        if (!function_exists('get_registered_meta_keys') || !post_type_supports($type, 'custom-fields')) {
            return [];
        }
        $keys = array_replace(get_registered_meta_keys('post'), get_registered_meta_keys('post', $type));
        $registered = [];
        $owners = [];
        foreach ($keys as $key => $args) {
            if (empty($args['show_in_rest'])) {
                continue;
            }
            $options = is_array($args['show_in_rest']) ? $args['show_in_rest'] : [];
            $name = $options['name'] ?? $key;
            if (!self::eligible($name)) {
                continue;
            }
            // Multiple storage keys can claim the same REST property. It is
            // impossible to tell which value survived, so omit that property.
            if (isset($owners[$name])) {
                unset($registered[$owners[$name]]);
                continue;
            }
            $owners[$name] = $key;
            if (!self::eligible($key) || isset($boxFields[$key]) || !metadata_exists('post', $id, $key)) {
                continue;
            }
            // ACF keeps a field-key reference alongside the stored value, also
            // for repeater subfields. Its REST policy belongs to the ACF group.
            $reference = get_post_meta($id, '_' . $key, true);
            if (is_string($reference) && strpos($reference, 'field_') === 0) {
                continue;
            }
            $registered[$key] = ['name' => $name, 'single' => $options['single'] ?? $args['single']];
        }
        return $registered;
    }

    /** Only a new, exact name returned by trusted site PHP opts into a local read. */
    private static function select(array $values, string $filter, string $type, int $id, callable $extra): array
    {
        $values = array_filter($values, [self::class, 'eligible'], ARRAY_FILTER_USE_KEY);
        $keys = apply_filters($filter, array_keys($values), $type, $id);
        if (!is_array($keys)) {
            return [];
        }
        $selected = [];
        foreach ($keys as $key) {
            if (!self::eligible($key) || array_key_exists($key, $selected)) {
                continue;
            }
            if (array_key_exists($key, $values)) {
                $selected[$key] = $values[$key];
            } else {
                $value = $extra($key);
                if ($value !== null) {
                    $selected[$key] = $value;
                }
            }
        }
        return $selected;
    }

    private static function eligible($key): bool
    {
        // Empty keys, including "0", ask get_post_meta() for every key.
        return is_string($key) && !empty($key) && $key[0] !== '_' && function_exists('is_protected_meta')
            && !is_protected_meta($key, 'post');
    }

    /** Repeaters, relationship fields and stored arrays can contain nested records. */
    private static function fieldValue($value, int $depth = 0)
    {
        if (!is_object($value) && !is_array($value)) {
            return $value;
        }
        // Avoid following cyclic provider data. Relationship fields can include
        // full WP_Post objects, including unpublished or password-protected posts.
        $items = is_object($value) ? get_object_vars($value) : $value;
        $post = $value instanceof \WP_Post || isset($items['ID'], $items['post_status']);
        if ($depth >= 64 || ($post
            && (($items['post_status'] ?? '') !== 'publish' || (string) ($items['post_password'] ?? '') !== ''))) {
            return null;
        }
        $result = [];
        foreach ($items as $key => $item) {
            if (in_array($key, ['post_password', 'user_pass', 'user_activation_key'], true)
                || ($depth > 0 && is_string($key) && !self::eligible($key))) {
                continue;
            }
            $result[$key] = self::fieldValue($item, $depth + 1);
        }
        return is_object($value) ? (object) $result : $result;
    }
}
