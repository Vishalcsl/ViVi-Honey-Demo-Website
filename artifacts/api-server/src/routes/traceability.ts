import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, batchesTable } from "@workspace/db";
import { VerifyBatchBody, VerifyBatchResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/traceability/verify", async (req, res): Promise<void> => {
  const parsed = VerifyBatchBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const code = parsed.data.code.trim().toUpperCase();

  const [batch] = await db
    .select()
    .from(batchesTable)
    .where(eq(batchesTable.batchNumber, code));

  if (!batch) {
    res.status(404).json({ error: "Batch not found. Please check the code and try again." });
    return;
  }

  res.json(
    VerifyBatchResponse.parse({
      found: true,
      batchNumber: batch.batchNumber,
      productName: batch.productName,
      origin: batch.origin,
      harvestSeason: batch.harvestSeason,
      floralSource: batch.floralSource,
      purityScore: batch.purityScore,
      moistureLevel: parseFloat(String(batch.moistureLevel)),
      certifications: batch.certifications,
      labReport: batch.labReport ?? "Available on request",
      verifiedAt: batch.verifiedAt?.toISOString() ?? new Date().toISOString(),
    })
  );
});

export default router;
