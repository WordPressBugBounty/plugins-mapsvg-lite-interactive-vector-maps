<?php

declare(strict_types=1);

namespace MapSVG\DataLayer\Post;

use MapSVG\AppCodePolicy;

/** Derived publication data. Never accept a field list from an authoring request. */
final class PostFieldReferences
{
    private const EMPTY_LIST = ['acf' => [], 'metabox' => [], 'meta' => [], 'acfAll' => false, 'metaboxAll' => false];
    private array $fields = self::EMPTY_LIST;

    public static function scan(array $options): array
    {
        $scanner = new self();
        $scanner->visit($options);
        foreach (['acf', 'metabox', 'meta'] as $group) {
            $scanner->fields[$group] = array_values($scanner->fields[$group]);
        }
        return $scanner->fields;
    }

    public static function forMap(array $options): array
    {
        return is_array($options['publicPostFields'] ?? null)
            ? $options['publicPostFields'] : self::scan($options);
    }

    public static function merge(array $left, array $right): array
    {
        foreach (['acf', 'metabox', 'meta'] as $group) {
            $left[$group] = array_values(array_unique(array_merge($left[$group] ?? [], $right[$group] ?? [])));
        }
        foreach (['acfAll', 'metaboxAll'] as $flag) {
            $left[$flag] = !empty($left[$flag]) || !empty($right[$flag]);
        }
        return $left;
    }

    /** Walk template dictionaries, legacy string slots, node scripts and sparse Scene changes. */
    private function visit($value, string $mode = ''): void
    {
        if (is_string($value)) {
            if ($mode === 'js') $this->javascript($value);
            if ($mode === 'template') $this->handlebars($value);
            return;
        }
        if (!is_array($value) && !is_object($value)) return;
        $items = (array) $value;
        if (isset($items['path'], $items['value']) && is_array($items['path']) && !$mode) {
            $slot = '';
            foreach ($items['path'] as $key) $slot = self::slot($key, $slot);
            $this->visit($items['value'], $slot);
            return;
        }
        foreach ($items as $key => $item) {
            if ($key === 'publicPostFields' || $key === 'css') continue;
            if (!$mode && in_array($key, ['database', 'regions', 'markers', 'dataBindings'], true)) continue;
            $this->visit($item, self::slot($key, $mode));
        }
    }

    private static function slot($key, string $mode): string
    {
        if ($mode === 'js' || $key === 'js' || $key === 'javascript') return 'js';
        if ($mode === 'template') return $mode;
        if (in_array($key, AppCodePolicy::HOOKS, true)) return 'js';
        if (is_string($key) && preg_match('/(?:templates?|partials?)$/i', $key)) return 'template';
        return $mode;
    }

    private function add(string $group, ?string $name): void
    {
        if ($name === null) {
            // Dynamic access never authorizes arbitrary WordPress metadata.
            if ($group !== 'meta') $this->fields[$group . 'All'] = true;
        } elseif ($name !== '' && $name[0] !== '_') {
            $this->fields[$group][$name] = $name;
        }
    }

    private function handlebars(string $html): void
    {
        $html = preg_replace('/\{\{!--.*?--\}\}|\{\{!.*?\}\}/s', '', $html);
        preg_match_all('/\{\{+([^{}]*)\}\}/', $html, $tags);
        foreach ($tags[1] as $tag) {
            // Consume literal lookup before detecting whole-object helper arguments.
            $tag = preg_replace_callback('~\blookup\s+(?:[\w@./-]+\.)?(acf|metabox|meta)\s+(["\x27])([^"\x27]*)\2~',
                function ($match) {
                    $this->add($match[1], $match[3]);
                    return '';
                }, $tag);
            // Ignore quoted helper text and consume nested paths as a single reference.
            preg_match_all('~["\x27][^"\x27]*["\x27](*SKIP)(*F)|\b(acf|metabox|meta)\b(?:\.\[([^\]]+)\]|\.([\w-]+))?(?:\.[\w.\[\]-]+)?~u',
                $tag, $matches, PREG_SET_ORDER);
            foreach ($matches as $match) {
                $this->add($match[1], $match[3] ?? $match[2] ?? null);
            }
        }
    }

    private function javascript(string $code): void
    {
        // Keep quoted field paths and bracket literals, skip JS comments.
        $strings = <<<'REGEX'
"(?:[^"\\]++|\\.)*"|'(?:[^'\\]++|\\.)*'|`(?:[^`\\]++|\\.)*`
REGEX;
        $code = preg_replace("~(?:$strings)(*SKIP)(*F)|//[^\\r\\n]*|/\\*.*?\\*/~s", ' ', $code);
        if ($code === null) return;
        $pattern = <<<'REGEX'
~\b(acf|metabox|meta)\b\s*(?:
    \??\.\s*([\w$-]+)
    | (?:\?\.)?\[\s*(?:(["'`])([^"'`]*?)\3\s*\])?
)~ux
REGEX;
        preg_match_all($pattern, $code, $matches, PREG_SET_ORDER);
        foreach ($matches as $match) {
            $name = $match[4] ?? $match[2] ?? null;
            if (($match[3] ?? '') === '`' && strpos($name, '${') !== false) $name = null;
            $this->add($match[1], $name);
        }
        // Whole arguments, spreads and for-in loops. A guard such as if (post.acf)
        // does not by itself consume any values.
        $code = preg_replace("~$strings~s", ' ', $code);
        if ($code === null) return;
        $whole = <<<'REGEX'
~(?:\b(?:if|while|switch)\s*\(\s*[^()]*?\b(?:acf|metabox)\s*\)(*SKIP)(*F))
|(?:\.\.\.|\bin\s+|[(,])\s*(?:(?:[\w$?]++|\.|\[[^\]]*\]|\([^()]*\))*\.)?(acf|metabox)\s*(?=[,)}\]])
~ux
REGEX;
        preg_match_all($whole, $code, $matches);
        foreach ($matches[1] as $group) $this->add($group, null);
    }
}
