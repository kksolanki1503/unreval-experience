const app = require("express")();

app.use("/contactus", require("./contact.route"));

module.exports = app;
