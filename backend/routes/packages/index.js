const app = require("express")();

app.use("/package", require("./package.route"));

module.exports = app;
