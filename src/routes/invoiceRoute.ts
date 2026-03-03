import {Router} from "express";
import multer from "multer";
import { processInvoiceController } from "../controller/invoiceController";

const router = Router();
const upload = multer();

router.post("/process", upload.single("file"), processInvoiceController);

export default router;
