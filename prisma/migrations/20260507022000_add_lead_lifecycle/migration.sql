ALTER TYPE "ServiceType" ADD VALUE IF NOT EXISTS 'BODY_REPAIR';
ALTER TYPE "LeadStatus" ADD VALUE IF NOT EXISTS 'SPAM';

CREATE TYPE "NotificationStatus" AS ENUM ('PENDING', 'SENT', 'FAILED', 'DISABLED');
CREATE TYPE "NotificationChannel" AS ENUM ('EMAIL', 'CRM', 'TELEGRAM', 'ADMIN');

ALTER TABLE "Lead"
  ADD COLUMN "sourcePage" TEXT NOT NULL DEFAULT '/',
  ADD COLUMN "normalizedPhone" TEXT,
  ADD COLUMN "utmSource" TEXT,
  ADD COLUMN "utmMedium" TEXT,
  ADD COLUMN "utmCampaign" TEXT,
  ADD COLUMN "utmContent" TEXT,
  ADD COLUMN "utmTerm" TEXT,
  ADD COLUMN "referrer" TEXT,
  ADD COLUMN "consentPersonalDataAt" TIMESTAMP(3),
  ADD COLUMN "privacyAcceptedAt" TIMESTAMP(3),
  ADD COLUMN "marketingConsentAt" TIMESTAMP(3),
  ADD COLUMN "captchaVerified" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN "honeypotFilled" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN "notificationStatus" "NotificationStatus" NOT NULL DEFAULT 'PENDING',
  ADD COLUMN "notificationAttempts" INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN "notificationErrorAt" TIMESTAMP(3),
  ADD COLUMN "lastNotificationChannel" "NotificationChannel";

ALTER TABLE "Lead" ALTER COLUMN "consentPersonalData" SET DEFAULT false;
ALTER TABLE "Lead" ALTER COLUMN "privacyAccepted" SET DEFAULT false;

CREATE TABLE "LeadEvent" (
  "id" UUID NOT NULL,
  "leadId" UUID NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "type" TEXT NOT NULL,
  "note" TEXT,
  "actor" TEXT,

  CONSTRAINT "LeadEvent_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "LeadNotification" (
  "id" UUID NOT NULL,
  "leadId" UUID NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "channel" "NotificationChannel" NOT NULL,
  "status" "NotificationStatus" NOT NULL DEFAULT 'PENDING',
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "lastErrorAt" TIMESTAMP(3),
  "lastError" TEXT,

  CONSTRAINT "LeadNotification_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Lead_sourceSection_idx" ON "Lead"("sourceSection");
CREATE INDEX "Lead_normalizedPhone_idx" ON "Lead"("normalizedPhone");
CREATE INDEX "Lead_notificationStatus_idx" ON "Lead"("notificationStatus");
CREATE INDEX "LeadEvent_leadId_idx" ON "LeadEvent"("leadId");
CREATE INDEX "LeadEvent_createdAt_idx" ON "LeadEvent"("createdAt");
CREATE INDEX "LeadNotification_leadId_idx" ON "LeadNotification"("leadId");
CREATE INDEX "LeadNotification_status_idx" ON "LeadNotification"("status");
CREATE INDEX "LeadNotification_channel_idx" ON "LeadNotification"("channel");

ALTER TABLE "LeadEvent"
  ADD CONSTRAINT "LeadEvent_leadId_fkey"
  FOREIGN KEY ("leadId") REFERENCES "Lead"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "LeadNotification"
  ADD CONSTRAINT "LeadNotification_leadId_fkey"
  FOREIGN KEY ("leadId") REFERENCES "Lead"("id") ON DELETE CASCADE ON UPDATE CASCADE;
