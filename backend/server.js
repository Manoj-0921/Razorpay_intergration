import expess from "express";
import app from "./app.js";
import router from "./routes/productRoutes.js";
import dotenv from "dotenv";
app.use(expess.json());
app.use(expess.urlencoded({ extended: true }));
import Razorpay from "razorpay";

dotenv.config();
const port = process.env.PORT || 8000;

export const razorpay = new Razorpay({
  key_id: process.env.Razorpay_API_KEY,
  key_secret: process.env.Razorpay_API_SECRET,
});

app.use("/api/v1", router);

app.listen(port, () => {
  console.log(`the server is running on the port ${port}`);
});
