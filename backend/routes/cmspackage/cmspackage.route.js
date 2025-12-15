const express = require("express");
const router = express.Router();
const cmspackageController = require("../../controllers/cmspackage.controller");
router.get("/getpackage", cmspackageController.getCmspackage);

module.exports = router;
