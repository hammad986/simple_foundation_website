import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contactRouter from "./contact";
import volunteerRouter from "./volunteer";
import donateRouter from "./donate";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use(volunteerRouter);
router.use(donateRouter);

export default router;
