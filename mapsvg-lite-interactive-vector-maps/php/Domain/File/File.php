<?php

namespace MapSVG;

class File implements FileInterface
{

    public $relativeUrl;
    public $serverPath;
    public $pathShort;
    public $name;
    public $body;

    public function __construct($file)
    {
        if (isset($file['relativeUrl'])) {
            $this->setRelativeUrl($file['relativeUrl']);
            $path = $this->convertUrlToServerPath($this->relativeUrl);
            $this->setServerPath($path);
        } elseif (isset($file['serverPath'])) {
            $this->setServerPath($file['serverPath']);
            $this->updateRelativeUrl();
        }
        if (isset($file['name'])) {
            $this->setName($file['name']);
        }
        if (isset($file['tmp_name'])) {
            require_once(ABSPATH . 'wp-admin/includes/file.php');
            WP_Filesystem();
            global $wp_filesystem;

            if ($wp_filesystem->exists($file['tmp_name'])) {
                $data = $wp_filesystem->get_contents($file['tmp_name']);
                $this->setBody($data);
            }
        }
        if (!function_exists('wp_get_current_user')) {
            include_once(ABSPATH . "wp-includes/pluggable.php");
        }
        if (isset($this->relativeUrl) && !isset($this->name)) {
            $this->setName(sanitize_file_name(basename($this->relativeUrl)));
        }
    }

    public function setName($name)
    {
        $this->name = $name;
    }
    public function getName()
    {
        return $this->name;
    }

    public function convertServerPathToUrl($path)
    {
        foreach ([[MAPSVG_UPLOADS_DIR, MAPSVG_UPLOADS_URL], [MAPSVG_MAPS_DIR, MAPSVG_MAPS_URL]] as [$folder, $url]) {
            $root = realpath($folder);
            foreach (array_filter([$folder, $root]) as $directory) {
                if (self::isInside((string) $path, $directory)) {
                    $relative = substr($path, strlen(rtrim($directory, DIRECTORY_SEPARATOR)) + 1);
                    return rtrim((string) wp_parse_url($url, PHP_URL_PATH), '/') . '/' . str_replace(DIRECTORY_SEPARATOR, '/', $relative);
                }
            }
        }
        return '';
    }

    /** Both paths use local filesystem separators. The directory itself is excluded. */
    public static function isInside(string $path, string $directory): bool
    {
        return $directory !== '' && strpos($path, rtrim($directory, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR) === 0;
    }

    protected function getLastTwoFolders($path, $separator)
    {
        $parts = explode($separator, $path);
        $total = count($parts);
        $res = $parts[$total - 2] . $separator . $parts[$total - 1];
        return $res;
    }

    public function convertUrlToServerPath($url)
    {
        $location = self::urlLocation($url);
        if ($location === null || !$location[0]) {
            return '';
        }
        [$folder, $relative] = $location;
        clearstatcache(true);
        $root = realpath($folder);
        $path = realpath($folder . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $relative));
        return $root !== false && $path !== false && self::isInside($path, $root) && is_file($path) ? $path : '';
    }

    private static function urlLocation($url): ?array
    {
        if (!is_string($url) || strpos($url, "\0") !== false || strpos($url, '\\') !== false) {
            return null;
        }
        $parts = wp_parse_url($url);
        $path = $parts['path'] ?? '';
        if (($path[0] ?? '') !== '/' || isset($parts['query']) || isset($parts['fragment'])
            || isset($parts['user']) || preg_match('~//|/\.{1,2}(?:/|$)~', $path)) {
            return null;
        }
        if (isset($parts['scheme']) && (!isset($parts['host']) || !in_array(strtolower($parts['scheme']), ['http', 'https'], true))) {
            return null;
        }
        foreach ([[MAPSVG_UPLOADS_DIR, MAPSVG_UPLOADS_URL, 'uploads/'], [MAPSVG_MAPS_DIR, MAPSVG_MAPS_URL, '']] as [$folder, $urlRoot, $label]) {
            $base = wp_parse_url($urlRoot);
            $prefix = rtrim((string) ($base['path'] ?? ''), '/') . '/';
            if ($prefix === '/' || strpos($path, $prefix) !== 0 || $path === $prefix) {
                continue;
            }
            if (isset($parts['host']) && strcasecmp($parts['host'], $base['host'] ?? '') !== 0) {
                continue;
            }
            return [$folder, substr($path, strlen($prefix)), $label];
        }
        return null;
    }

    public function setServerPath($path)
    {
        $this->serverPath = $path;
    }

    public function setRelativeUrl($url)
    {
        $this->relativeUrl = $url;
        $location = self::urlLocation($url);
        $this->pathShort = $location === null ? $url : $location[2] . $location[1];
    }

    public function updateRelativeUrl()
    {
        $url = $this->convertServerPathToUrl($this->serverPath);
        $this->setRelativeUrl($url);
    }

    public function getRelativeUrl()
    {
        return $this->relativeUrl;
    }

    public function setBody($data)
    {
        $this->body = $data;
    }
    public function getBody()
    {
        return $this->body;
    }
}
