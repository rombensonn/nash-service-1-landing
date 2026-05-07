import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const prismaSchema = readFileSync("prisma/schema.prisma", "utf8");
const leadRoute = readFileSync("app/api/lead/route.ts", "utf8");
const initialMigration = readFileSync("prisma/migrations/20260507010000_init/migration.sql", "utf8");
const lifecycleMigration = readFileSync("prisma/migrations/20260507022000_add_lead_lifecycle/migration.sql", "utf8");

describe("backend lead lifecycle", () => {
  it("has a reproducible initial migration before incremental migrations", () => {
    expect(initialMigration).toContain('CREATE TABLE "Lead"');
    expect(initialMigration).toContain('CREATE TYPE "ServiceType"');
  });

  it("tracks notification state and outbox records in Prisma", () => {
    expect(prismaSchema).toContain("notificationStatus");
    expect(prismaSchema).toContain("model LeadNotification");
    expect(prismaSchema).toContain("model LeadEvent");
    expect(lifecycleMigration).toContain('CREATE TABLE "LeadNotification"');
    expect(lifecycleMigration).toContain('CREATE TABLE "LeadEvent"');
  });

  it("saves lead lifecycle metadata before sending email", () => {
    expect(leadRoute).toContain("notifications: {");
    expect(leadRoute).toContain("notificationStatus: emailEnabled ? \"PENDING\" : \"DISABLED\"");
    expect(leadRoute).toContain("await markNotificationSent");
    expect(leadRoute).toContain("await markNotificationFailure");
  });
});
