import { Router, type IRouter } from "express";
import healthRouter from "./health";
import productsRouter from "./products";
import traceabilityRouter from "./traceability";
import inquiryRouter from "./inquiry";

const router: IRouter = Router();

router.use(healthRouter);
router.use(productsRouter);
router.use(traceabilityRouter);
router.use(inquiryRouter);

export default router;
