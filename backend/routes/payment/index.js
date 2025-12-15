const app = require("express")();

app.use("/payment", require("./payment.route"));

module.exports = app;
