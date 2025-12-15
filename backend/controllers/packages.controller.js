// exports.packageInformations = async (req, res) => {
//   let { packageId } = req.params;
//   try {
//     let package = await query(`SELECT * FROM packages WHERE id = ?`, [
//       packageId,
//     ]);
//     if (package.length === 0) {
//       return res.status(404).json({ message: "Package not found" });
//     }
//     let packageDetails = package[0];
//     let packageFeatures = await query(
//       `SELECT * FROM package_features WHERE package_id = ?`,
//       [packageId]
//     );
//     let packageImages = await query(
//       `SELECT * FROM package_images WHERE package_id = ?`,
//       [packageId]
//     );
//   } catch (error) {
//     console.log("error", error);
//     return res.status(500).json({ message: "Internal Server Error" });
//   }
// };
const { connectToDatabaseMongo } = require("../dbConnections/mongoDb");

exports.homePagePackages = async (req, res) => {
  try {
    const db = await connectToDatabaseMongo("unravel");
    const packages = db.collection("packages");
    let data = await packages.find({
      
    }).toArray();
    res.status(200).json(data);
  } catch (error) {}
};

exports.getAllPackages = async (req, res) => {
  try {
    let countryList = await query(`SELECT * FROM countries`);
    let packages = await query(`SELECT * FROM packages`);
  } catch (error) {}
};
