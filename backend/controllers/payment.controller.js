const Razorpay = require("razorpay");
const {
  validateWebhookSignature,
} = require("razorpay/dist/utils/razorpay-utils");
const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = require("../config/key");

//==========razorpay credentials============
const razorpay = new Razorpay({
  key_id: RAZORPAY_KEY_ID,
  key_secret: RAZORPAY_KEY_SECRET,
});

exports.createOrder = async (req, res) => {
  let { amount, currency, receipt, notes } = req.body;

  const options = {
    amount: amount * 100, // amount in smallest currency unit
    currency: currency,
    receipt,
    notes,
  };

  try {
    const response = await razorpay.orders.create(options);
    return res.status(200).json(response);
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ message: "Error Creating Order" });
  }
};

exports.PaymentSuccess = async (req, res) => {
  const { razorpay_payment_id, razorpay_order_id, razorpay_signature } =
    req.query;

  try {
    const response = await razorpay.payments.fetch(razorpay_payment_id);
    return res.status(200).json(response);
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ message: "Error Fetching Payment" });
  }
};

exports.VerifyPayment = async (req, res) => {
  const { razorpay_payment_id, razorpay_order_id, razorpay_signature } =
    req.query;

  const secret = razorpay.key_secret;
  const body = razorpay_order_id + "|" + razorpay_payment_id;
  try {
    const isValid = validateWebhookSignature(body, razorpay_signature, secret);
    if (isValid) {
      const orders = await razorpay.orders.fetch(razorpay_order_id);
      const payments = await razorpay.payments.fetch(razorpay_payment_id);

      if (orders.status !== "paid" || payments.status !== "captured") {
        return res.status(400).json({ message: "Payment is not valid" });
      }
      if (orders.amount !== payments.amount) {
        return res.status(400).json({ message: "Payment is not valid" });
      }

      return res.status(200).json({ message: "Payment is valid" });
    } else {
      return res.status(400).json({ message: "Payment is not valid" });
    }
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ message: "Error Verifying Payment" });
  }
};
