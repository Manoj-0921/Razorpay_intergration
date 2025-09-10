import { razorpay } from "../server.js";
import crypto from "crypto";
import dotenv from "dotenv";
dotenv.config();
export const processPayment = async (req, res) => {
  console.log(req.body, "req");
  const { name, amount } = req.body;
  const options = {
    amount: amount * 100,

    currency: "INR",
    notes: {
      customer_Name: name,
    },
  };
  const order = await razorpay.orders.create(options);
  res.status(200).json({
    success: true,
    order,
  });
};
export const getKey = (req, res) => {
  res.status(200).json({
    key: process.env.Razorpay_API_KEY,
  });
};
export const paymentVerification = async (req, res) => {
  console.log(req.body, "req");
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expected_signature = crypto
    .createHmac("sha256", process.env.Razorpay_API_SECRET)
    .update(body.toString())
    .digest("hex");

  const isAuthentic = expected_signature === razorpay_signature;

  if (!isAuthentic) {
    return res.status(400).json({
      success: false,
      message: "Invalid signature",
    });
  }

  // Fetch full payment details from Razorpay
  const paymentDetails = await razorpay.payments.fetch(razorpay_payment_id);
  console.log(paymentDetails, "dd");
  const amount = paymentDetails.amount / 100; // Convert to INR
  const method = paymentDetails.method || "N/A";
  const customer_Name = paymentDetails.notes?.customer_Name || "N/A";
  const productName = paymentDetails.notes?.productname || "N/A";
  const cart = paymentDetails.notes?.cart || "N/A";
  const date = new Date(paymentDetails.created_at * 1000).toLocaleDateString();
  const time = new Date(paymentDetails.created_at * 1000).toLocaleTimeString();

  return res.redirect(
    `http://localhost:5173/paymentSuccess?reference=${razorpay_payment_id}&receipt=${razorpay_order_id}&name=${customer_Name}&cart=${cart}&amount=${amount}&productName=${productName}&method=${method}&date=${encodeURIComponent(
      date
    )}&time=${encodeURIComponent(time)}`
  );
};
