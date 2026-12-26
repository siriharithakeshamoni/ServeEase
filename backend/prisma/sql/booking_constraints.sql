-- Rules PostgreSQL enforces even if application code has a bug.
-- Prisma's schema language cannot express these, so they are appended to the first migration
-- by `npm run db:init` (see scripts/first-migration.js).

-- 1. A slot can have only ONE live booking. Many customers may REQUEST the same slot,
--    but once one booking is ACCEPTED (or in progress / completed) the database refuses a second.
CREATE UNIQUE INDEX "bookings_one_live_booking_per_slot"
  ON "bookings" ("slotId")
  WHERE "status" IN ('ACCEPTED', 'IN_PROGRESS', 'COMPLETED');

-- 2. A customer cannot have two open requests for the same slot.
CREATE UNIQUE INDEX "bookings_one_open_request_per_customer_slot"
  ON "bookings" ("customerId", "slotId")
  WHERE "status" IN ('REQUESTED', 'ACCEPTED', 'IN_PROGRESS');

-- 3. Data sanity checks.
ALTER TABLE "availability_slots" ADD CONSTRAINT "availability_slots_end_after_start" CHECK ("endTime" > "startTime");
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_rating_between_1_and_5" CHECK ("rating" BETWEEN 1 AND 5);
ALTER TABLE "services" ADD CONSTRAINT "services_price_not_negative" CHECK ("price" >= 0);
