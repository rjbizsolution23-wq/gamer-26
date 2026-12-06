-- GTA Empire — Initial Database Schema
-- Run: mysql -u root -p gta_empire < 001_initial_schema.sql

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS `rj_transactions` (
    `id`         INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `sender`     VARCHAR(60)  NOT NULL,
    `receiver`   VARCHAR(60)  NOT NULL,
    `amount`     INT UNSIGNED NOT NULL,
    `fee`        INT UNSIGNED NOT NULL DEFAULT 0,
    `type`       ENUM('transfer','deposit','withdraw','payday','purchase') NOT NULL,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    INDEX `idx_sender`   (`sender`),
    INDEX `idx_receiver` (`receiver`),
    INDEX `idx_created`  (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `rj_player_meta` (
    `identifier`    VARCHAR(60)  NOT NULL,
    `playtime`      INT UNSIGNED NOT NULL DEFAULT 0,
    `warnings`      TINYINT UNSIGNED NOT NULL DEFAULT 0,
    `last_seen`     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `created_at`    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`identifier`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `marketplace_products` (
    `id`          INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `slug`        VARCHAR(80)  NOT NULL UNIQUE,
    `name`        VARCHAR(120) NOT NULL,
    `description` TEXT         NOT NULL,
    `price_usd`   DECIMAL(8,2) NOT NULL,
    `category`    VARCHAR(40)  NOT NULL,
    `version`     VARCHAR(20)  NOT NULL DEFAULT '1.0.0',
    `downloads`   INT UNSIGNED NOT NULL DEFAULT 0,
    `active`      TINYINT(1)   NOT NULL DEFAULT 1,
    `created_at`  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    INDEX `idx_category` (`category`),
    INDEX `idx_active`   (`active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
