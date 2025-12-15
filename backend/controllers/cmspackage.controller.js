const { connectToDatabaseMongo } = require("../dbConnections/mongoDb");

exports.getCmspackage = async (req, res) => {
  const { place } = req.query;
  console.log(place, "place");
  const db = await connectToDatabaseMongo("unreval");

  const packages = db.collection("cmspackage");
  let data = await packages.find({}).toArray();
  return res.json({ data });
};
