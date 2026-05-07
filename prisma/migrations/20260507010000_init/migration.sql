CREATE TYPE "ServiceType" AS ENUM ('TIRE', 'AUTO_SERVICE', 'DIAGNOSTICS', 'OIL_CHANGE', 'BRAKES', 'WHEELS', 'OTHER');

CREATE TYPE "CookiesConsent" AS ENUM ('NECESSARY', 'ANALYTICS', 'ALL');

CREATE TYPE "LeadStatus" AS ENUM ('NEW', 'CONTACTED', 'BOOKED', 'DONE', 'CANCELLED');

CREATE TABLE "Lead" (
  "id" UUID NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "sourceSection" TEXT NOT NULL,
  "serviceType" "ServiceType" NOT NULL,
  "name" TEXT,
  "phone" TEXT NOT NULL,
  "carMakeModel" TEXT,
  "wheelSize" TEXT,
  "preferredDateTime" TEXT,
  "comment" TEXT,
  "photoUrl" TEXT,
  "consentPersonalData" BOOLEAN NOT NULL,
  "consentPersonalDataVersion" TEXT NOT NULL,
  "privacyAccepted" BOOLEAN NOT NULL,
  "privacyVersion" TEXT NOT NULL,
  "marketingConsent" BOOLEAN NOT NULL DEFAULT false,
  "cookiesConsent" "CookiesConsent",
  "ipAddressEncrypted" TEXT,
  "userAgent" TEXT,
  "status" "LeadStatus" NOT NULL DEFAULT 'NEW',
  "adminNote" TEXT,

  CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Lead_createdAt_idx" ON "Lead"("createdAt");
CREATE INDEX "Lead_status_idx" ON "Lead"("status");
CREATE INDEX "Lead_serviceType_idx" ON "Lead"("serviceType");
