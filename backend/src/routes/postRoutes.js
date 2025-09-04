import express from "express";
import multer from "multer";
import { createPost, getPosts } from "../controllers/postController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();
const upload = multer({ dest: "src/uploads/" });

router.post("/", authMiddleware, upload.single("image"), createPost);
router.get("/", getPosts);

export default router;
