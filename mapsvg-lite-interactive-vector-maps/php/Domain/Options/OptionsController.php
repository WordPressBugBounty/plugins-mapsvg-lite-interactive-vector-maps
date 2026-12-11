<?php

namespace MapSVG;

/**
 * Options Controller.
 * Contains just one "update" method that updates options in the database.
 * @package MapSVG
 */
class OptionsController extends Controller
{

    public static function update($request)
    {
        if (!Options::canManage()) {
            return new \WP_Error('rest_forbidden', 'Only site administrators can change MapSVG settings.', ['status' => 403]);
        }

        $raw = $request['options'] ?? null;
        $options = is_string($raw) ? json_decode($raw, true) : $raw;
        if (!is_array($options)) {
            return new \WP_REST_Response(['error' => 'Invalid options payload'], 400);
        }

        // Validate the entire request before writing any of its settings.
        foreach ($options as $key => &$value) {
            switch ($key) {
                case 'google_api_key':
                case 'google_geocoding_api_key':
                    if (is_string($value)) {
                        $value = trim($value);
                        continue 2;
                    }
                    break;
                case 'allowed_shortcodes':
                    if (is_array($value) && count($value) === count(array_filter($value, 'is_string'))) {
                        $value = array_values(array_unique(array_map('trim', $value)));
                        continue 2;
                    }
                    break;
                case 'license_activate_prompt_dismissed':
                    if (in_array($value, [true, false, 0, 1, '0', '1'], true)) {
                        $value = (int) $value;
                        continue 2;
                    }
                    break;
            }
            return new \WP_REST_Response(['error' => 'Unsupported setting or invalid setting value'], 400);
        }
        unset($value);

        Options::setAll($options);
        return new \WP_REST_Response(['ok' => true], 200);
    }
}
