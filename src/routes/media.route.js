import express from "express";
import mediaController from "../controllers/media.controller.js";

const router = express.Router({ mergeParams: true });

router.get("/list/:pageId", mediaController.getListNewPhim);
router.get("/detail/:slugMovie", mediaController.getDetailPhim);
router.get("/genres/:typeMovie", mediaController.getGenres);
router.get("/findsimilar", mediaController.getFindSimilarNames);

export default router;
