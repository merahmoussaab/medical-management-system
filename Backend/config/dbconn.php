<?php
class Database {
    private static $db = null;  

    public static function get() {
        if (self::$db === null) {
            $config = require __DIR__ . '/db.php';
            try {
                $connection = new PDO(
                    "mysql:host={$config['host']};dbname={$config['dbname']};charset=utf8",
                    $config['user'],
                    $config['pass'],
                    
                );
            } catch (PDOException $e) {
                die("Database connection failed: " . $e->getMessage());
            }
        }
        return $connection;
    }
}
