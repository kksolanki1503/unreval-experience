const { query } = require("../dbConnections/mysql.db");
const axios = require("axios");

exports.contactUs = async (req, res) => {
  let { name, email, company, mobile, message } = req.body;
  if (!name || !email || !company || !mobile || !message) {
    return res.status(400).json({ message: "All fields are required" });
  }
  try {
    let sql = `INSERT INTO contact_us (name, email, company, mobile, message) VALUES (?, ?, ?, ?, ?)`;
    let data = await query(sql, [name, email, company, mobile, message]);

    return res.status(200).json({ message: "Thank you for contacting us" });
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

exports.toUnresolve = async (req, res) => {
  try {
    const response = await axios.post(
      "https://upsolve.in/autoclarity/crm_data_in",
      {
        id: "E0000012",
        data: req.body, // expects { customer_name, customer_number, package_name }
      },
      {
        headers: {
          "Content-Type": "application/json",
          Cookie:
            "session=eyJfcGVybWFuZW50Ijp0cnVlfQ.Z-rqOA.ke7m3e8ESaxdtKW97A3_gfaYf0A",
        },
      }
    );
    res.status(200).json(response.data);
  } catch (error) {
    res
      .status(error.response?.status || 500)
      .json(error.response?.data || { message: error.message });
  }
};
