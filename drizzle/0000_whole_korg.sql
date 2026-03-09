CREATE TYPE "public"."status" AS ENUM('pending', 'delivered', 'cancelled');--> statement-breakpoint
CREATE TABLE "goods" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"brandId" integer,
	"description" text,
	"price" real DEFAULT 0,
	"images" text[],
	"oldPrice" real DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE "orders" (
	"id" serial PRIMARY KEY NOT NULL,
	"status" "status",
	"userId" integer
);
--> statement-breakpoint
CREATE TABLE "orderGoods" (
	"id" serial PRIMARY KEY NOT NULL,
	"goodId" integer,
	"quantity" integer NOT NULL,
	"orderId" integer
);
--> statement-breakpoint
ALTER TABLE "orderGoods" ADD CONSTRAINT "orderGoods_goodId_goods_id_fk" FOREIGN KEY ("goodId") REFERENCES "public"."goods"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orderGoods" ADD CONSTRAINT "orderGoods_orderId_orders_id_fk" FOREIGN KEY ("orderId") REFERENCES "public"."orders"("id") ON DELETE no action ON UPDATE no action;