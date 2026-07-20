import { Router, type IRouter } from "express";
import { db, insertContactSchema } from "@workspace/db";
import { contactsTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  const parsed = insertContactSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, error: parsed.error.message });
    return;
  }

  const [row] = await db.insert(contactsTable).values(parsed.data).returning({ id: contactsTable.id });
  res.status(201).json({ success: true, message: "Your message has been received. We'll get back to you soon!", id: row.id });
});

export default router;
