<?php

namespace MapSVG;

use MapSVG\DataLayer\SqlIdentifier;

final class SupportTokenStorage
{
    public static function exists(): bool
    {
        global $wpdb;
        $table = $wpdb->prefix . MAPSVG_PREFIX . 'tokens';
        return $wpdb->get_var($wpdb->prepare('SHOW TABLES LIKE %s', $wpdb->esc_like($table))) === $table;
    }

    public static function ensure(): bool
    {
        if (self::exists()) {
            return true;
        }

        global $wpdb;
        $table = SqlIdentifier::quote($wpdb->prefix . MAPSVG_PREFIX . 'tokens');
        return $wpdb->query("CREATE TABLE IF NOT EXISTS {$table} (
            `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
            `tokenFirstFour` CHAR(4) NOT NULL,
            `hashedToken` CHAR(32) NOT NULL,
            `accessRights` TEXT NOT NULL,
            `createdAt` DATETIME NOT NULL,
            `lastUsedAt` DATETIME,
            `type` VARCHAR(20) NOT NULL DEFAULT 'token',
            `schemaId` INT NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci") !== false;
    }
}
