const app = require("express")();

app.use("/cmspackage", require("./cmspackage.route"));

module.exports = app;
