<?php

declare(strict_types=1);

namespace MapSVG\DataLayer\Post;

/** Index live documents only. Drafts and immutable versions retain their authoring JSON. */
final class PostFieldMigration
{
    public static function run($db): void
    {
        $table = $db->mapsvg_prefix . 'maps';
        if (!preg_match('/\A[A-Za-z0-9_]+\z/D', $table)) throw new \InvalidArgumentException('Invalid maps table.');
        $exists = $db->get_var($db->prepare('SHOW TABLES LIKE %s', $db->esc_like($table)));
        if ($db->last_error) throw new \RuntimeException('Cannot verify maps table.');
        if (!$exists) return;
        $last = 0;
        do {
            $rows = $db->get_results($db->prepare(
                "SELECT id,options FROM `{$table}` WHERE id>%d ORDER BY id LIMIT 50", $last
            ), ARRAY_A);
            if ($db->last_error || !is_array($rows)) throw new \RuntimeException('Cannot read Map options.');
            foreach ($rows as $row) {
                $last = (int) $row['id'];
                $options = json_decode($row['options']);
                // Leave broken legacy documents to the existing recovery path.
                if (!$options instanceof \stdClass) continue;
                $fields = PostFieldReferences::scan((array) $options);
                if (isset($options->publicPostFields) && (array) $options->publicPostFields === $fields) continue;
                $options->publicPostFields = $fields;
                // Preserve object/array identity and never overwrite a concurrent save.
                $json = json_encode($options, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
                if ($db->query($db->prepare(
                    "UPDATE `{$table}` SET options=%s WHERE id=%d AND BINARY options=%s", $json, $last, $row['options']
                )) === false) throw new \RuntimeException('Cannot save linked post field references.');
            }
        } while (count($rows) === 50);
    }
}
