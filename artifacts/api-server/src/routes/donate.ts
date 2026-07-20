import { Router, type IRouter } from "express";
import { db, insertDonationSchema } from "@workspace/db";
import { donationsTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/donate", async (req, res) => {
  const parsed = insertDonationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, error: parsed.error.message });
    return;
  }

  const [row] = await db.insert(donationsTable).values(parsed.data).returning({ id: donationsTable.id });
  res.status(201).json({ success: true, message: "Thank you for your generous donation! A tax receipt will be sent to your email.", id: row.id });
});

export default router;
