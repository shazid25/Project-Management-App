import { Router } from "express";
import { createAttachment } from "../controllers/attachmentController";
import { upload } from "../utils/cloudinary";

const router = Router();

router.post("/", upload.single("file"), createAttachment);

export default router;
