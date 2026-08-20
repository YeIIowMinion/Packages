import express from "express";
import {
  createPack,
  getPack,
  deletePack,
  updatePack,
  updateStatus,
} from "../controllers/packageConrtollers.js";

const router = express.Router();

router.post("/", createPack);
router.get("/:trackingNumber", getPack);
router.patch("/:trackingNumber", updatePack);
router.patch("/:trackingNumber/status", updateStatus);
router.delete("/:trackingNumber", deletePack);

export default router;
