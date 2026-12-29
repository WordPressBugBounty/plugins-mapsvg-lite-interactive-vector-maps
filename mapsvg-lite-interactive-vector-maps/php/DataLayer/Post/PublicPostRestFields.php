<?php

declare(strict_types=1);

namespace MapSVG\DataLayer\Post;

/** Ask the site's own post controller and field providers for their guest view. */
final class PublicPostRestFields
{
    private static bool $reading = false;

    // WP_REST_Posts_Controller::prepare_item_for_response() sets up the Loop.
    private const LOOP_GLOBALS = [
        'post', 'id', 'authordata', 'currentday', 'currentmonth', 'page',
        'pages', 'multipage', 'more', 'numpages',
    ];

    public static function read(int $id, string $postType, array $fields): array
    {
        if (!$fields || self::$reading) {
            return [];
        }
        if (function_exists('rest_get_route_for_post')) {
            $route = rest_get_route_for_post($id);
        } else {
            // WordPress 5.0–5.4 predates the post route helper.
            $type = get_post_type_object($postType);
            $route = empty($type->show_in_rest) ? '' : '/wp/v2/' . ($type->rest_base ?: $postType) . '/' . $id;
        }
        if (!$route) {
            return [];
        }

        $request = new \WP_REST_Request('GET', $route);
        $params = [
            'context' => 'view',
            '_fields' => implode(',', array_merge(['id'], $fields)),
            'acf_format' => 'standard',
        ];
        $request->set_query_params($params);

        $loop = array_intersect_key($GLOBALS, array_flip(self::LOOP_GLOBALS));
        $outer = [$_SERVER, $_GET, $_POST, $_REQUEST, $_COOKIE];
        $wp = $GLOBALS['wp'] ?? null;
        $queryVars = $wp->query_vars ?? null;
        // ACF would otherwise attach a new set of embed hooks for every post.
        $noEmbeds = static fn () => false;
        self::$reading = true;
        try {
            // ACF reads the HTTP method from the outer request (often a POST
            // to MapSVG RPC). Some access filters check the global REST route
            // and cookie auth reads the outer nonce directly.
            $_SERVER['REQUEST_METHOD'] = 'GET';
            $_SERVER['REQUEST_URI'] = wp_make_link_relative(add_query_arg($params, rest_url($route)));
            $_SERVER['QUERY_STRING'] = (string) wp_parse_url($_SERVER['REQUEST_URI'], PHP_URL_QUERY);
            if (is_array($queryVars)) {
                $wp->query_vars['rest_route'] = $route;
            }
            unset($_SERVER['HTTP_X_HTTP_METHOD_OVERRIDE'], $_SERVER['HTTP_X_WP_NONCE'],
                $_SERVER['HTTP_AUTHORIZATION'], $_SERVER['PHP_AUTH_USER'], $_SERVER['PHP_AUTH_PW'],
                $_SERVER['HTTP_COOKIE']);
            $_POST = $_COOKIE = [];
            $_REQUEST = $_GET = $params;
            add_filter('acf/settings/rest_api_embed_links', $noEmbeds);
            $server = rest_get_server();
            if (is_wp_error($server->check_authentication()) || get_current_user_id() !== 0) {
                return [];
            }

            // Internal dispatch includes route permissions and rest_prepare_*,
            // but WordPress normally applies rest_post_dispatch only when serving HTTP.
            $response = rest_do_request($request);
            if ($response->get_status() !== 200) {
                return [];
            }
            $response = apply_filters('rest_post_dispatch', $response, $server, $request);
            if (!$response instanceof \WP_REST_Response || $response->get_status() !== 200
                || get_current_user_id() !== 0) {
                return [];
            }
            $data = $response->get_data();
            return is_array($data) && (int) ($data['id'] ?? 0) === $id
                ? array_intersect_key($data, array_flip($fields))
                : [];
        } finally {
            remove_filter('acf/settings/rest_api_embed_links', $noEmbeds);
            [$_SERVER, $_GET, $_POST, $_REQUEST, $_COOKIE] = $outer;
            foreach (self::LOOP_GLOBALS as $name) {
                if (array_key_exists($name, $loop)) {
                    $GLOBALS[$name] = $loop[$name];
                } else {
                    unset($GLOBALS[$name]);
                }
            }
            if (is_array($queryVars)) {
                $wp->query_vars = $queryVars;
            }
            if (get_current_user_id() !== 0) {
                wp_set_current_user(0);
            }
            self::$reading = false;
        }
    }
}
