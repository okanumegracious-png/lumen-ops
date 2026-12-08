ALTER TABLE "ServiceTicket"
ADD CONSTRAINT "ServiceTicket_alertId_fkey"
FOREIGN KEY ("alertId") REFERENCES "Alert"("id")
ON DELETE SET NULL ON UPDATE CASCADE;

CREATE INDEX "ServiceTicket_alertId_idx" ON "ServiceTicket"("alertId");
