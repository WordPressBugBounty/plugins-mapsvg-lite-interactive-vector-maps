<?php

namespace MapSVG;

/** Editor preferences belong to the signed-in user on the current site. */
final class AdminPreferences
{
    private static function metaKey(string $name): string
    {
        return 'mapsvg_editor_' . get_current_blog_id() . '_' . $name;
    }

    public static function panelsLayout()
    {
        $saved = get_user_meta(get_current_user_id(), self::metaKey('panels_layout'), true);
        return $saved !== '' ? $saved : Options::get('admin_panels_layout');
    }

    public static function lastMap(string $postType): ?int
    {
        $saved = get_user_meta(get_current_user_id(), self::metaKey('last_map_' . $postType), true);
        if ($saved === '') {
            $fallback = Options::get('post_editor_last_map');
            $saved = $fallback[$postType] ?? null;
        }
        return (int) $saved > 0 ? (int) $saved : null;
    }

    public static function chatConsent(): bool
    {
        return (bool) get_user_meta(get_current_user_id(), self::metaKey('chat_consent'), true);
    }

    public static function update($request)
    {
        $userId = get_current_user_id();
        $name = $request['name'] ?? null;
        $value = $request['value'] ?? null;

        switch ($name) {
            case 'panels_layout':
                $preview = $value['map-preview'] ?? null;
                if ((!is_int($preview) && !is_float($preview)) || $preview < 20 || $preview > 80) {
                    break;
                }
                $value = ['map-preview' => $preview, 'settings' => 100 - $preview];
                return self::save($userId, $name, $value);
            case 'last_map':
                $postType = $value['postType'] ?? null;
                $mapId = filter_var($value['mapId'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
                $type = is_string($postType) ? get_post_type_object($postType) : null;
                if (!$type || !current_user_can($type->cap->edit_posts) || $mapId === false) {
                    break;
                }
                return self::save($userId, 'last_map_' . $type->name, $mapId);
            case 'chat_consent':
                if (!in_array($value, [true, 'true'], true)) {
                    break;
                }
                return self::save($userId, $name, true);
        }

        return new \WP_REST_Response(['error' => 'Invalid editor preference'], 400);
    }

    private static function save(int $userId, string $name, $value): \WP_REST_Response
    {
        $key = self::metaKey($name);
        if (update_user_meta($userId, $key, $value) === false && get_user_meta($userId, $key, true) != $value) {
            return new \WP_REST_Response(['error' => 'Could not save editor preference'], 500);
        }
        return new \WP_REST_Response(['ok' => true], 200);
    }
}
