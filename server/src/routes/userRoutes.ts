import { Router } from "express";

import { getUser, getUsers, postUser, uploadProfilePicture } from "../controllers/userController";
import { upload } from "../utils/cloudinary";

const router = Router();

router.get("/", getUsers);
router.post("/", postUser);
router.get("/:userId", getUser);
router.post("/:userId/profile-picture", upload.single("file"), uploadProfilePicture);

export default router;
