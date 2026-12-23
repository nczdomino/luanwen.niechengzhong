CREATE TABLE `events` (
	`seq` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`created` text NOT NULL,
	`kind` text NOT NULL,
	`target` text NOT NULL,
	`value` text NOT NULL,
	`note` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `enterprises` (
	`id` text PRIMARY KEY NOT NULL,
	`version` text NOT NULL,
	`phase` text NOT NULL,
	`created` text NOT NULL,
	`source` text NOT NULL,
	`seconds` integer NOT NULL,
	`payload` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `interviews` (
	`id` text PRIMARY KEY NOT NULL,
	`version` text NOT NULL,
	`phase` text NOT NULL,
	`created` text NOT NULL,
	`source` text NOT NULL,
	`seconds` integer NOT NULL,
	`payload` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `students` (
	`id` text PRIMARY KEY NOT NULL,
	`version` text NOT NULL,
	`phase` text NOT NULL,
	`created` text NOT NULL,
	`source` text NOT NULL,
	`seconds` integer NOT NULL,
	`payload` text NOT NULL
);
