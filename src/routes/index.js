import express from "express";
import mediaRoute from "./media.route.js";

const router = express.Router();

router.use("/media", mediaRoute);

export default router;
