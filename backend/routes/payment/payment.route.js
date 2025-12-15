const express = require("express");
const router = express.Router();
const {
  createOrder,
  PaymentSuccess,
} = require("../../controllers/payment.controller");

router.post("/createorder", createOrder);
router.get("/paymentsuccess", PaymentSuccess);

module.exports = router;
