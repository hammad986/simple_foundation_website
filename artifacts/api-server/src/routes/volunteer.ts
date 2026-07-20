import { Router, type IRouter } from "express";
import { db, insertVolunteerSchema } from "@workspace/db";
import { volunteersTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/volunteer", async (req, res) => {
  const parsed = insertVolunteerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, error: parsed.error.message });
    return;
  }

  const [row] = await db.insert(volunteersTable).values(parsed.data).returning({ id: volunteersTable.id });
  res.status(201).json({ success: true, message: "Your volunteer application has been received! We'll contact you within 48 hours.", id: row.id });
});

export default router;
