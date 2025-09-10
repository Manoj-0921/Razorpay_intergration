import express, { Router } from "express";
import {
  processPayment,
  getKey,
  paymentVerification,
} from "../controllers/productController.js";
const router = express.Router();
router.route("/payment/process").post(processPayment);
router.route("/getkey").get(getKey);
router.route("/payment/Verfication").post(paymentVerification);
export default router;
