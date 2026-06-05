import { Router, type IRouter } from "express";
import { db, inquiriesTable } from "@workspace/db";
import { SubmitInquiryBody } from "@workspace/api-zod";
import crypto from "crypto";

const router: IRouter = Router();

router.post("/inquiry", async (req, res): Promise<void> => {
  const parsed = SubmitInquiryBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const referenceId = `VH-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

  await db.insert(inquiriesTable).values({
    ...parsed.data,
    referenceId,
  });

  res.status(201).json({
    success: true,
    message: "Thank you for reaching out. Our team will get back to you within 24–48 hours.",
    referenceId,
  });
});

export default router;
