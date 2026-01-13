ALTER TABLE `activity_log` MODIFY COLUMN `id` varchar(36) NOT NULL DEFAULT (uuid());--> statement-breakpoint
ALTER TABLE `answers` MODIFY COLUMN `id` varchar(36) NOT NULL DEFAULT (uuid());--> statement-breakpoint
ALTER TABLE `questions` MODIFY COLUMN `id` varchar(36) NOT NULL DEFAULT (uuid());--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `id` varchar(36) NOT NULL DEFAULT (uuid());