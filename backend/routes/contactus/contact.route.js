const express = require("express");
const router = express.Router();
const {
  contactUs,
  toUnresolve,
} = require("../../controllers/contactUs.controller");

router.post("/addcontactdetails", contactUs);

router.post("/toUnresolve", toUnresolve);

module.exports = router;
