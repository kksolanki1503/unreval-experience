const { MongoClient } = require("mongodb");
const { MONGODB_URL } = require("../config/key");

let client;
const connectToDatabaseMongo = async (dbName) => {
  try {
    if (!client || !client.topology || !client.topology.isConnected()) {
      client = new MongoClient(MONGODB_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      await client.connect();
      console.log("Connected to MongoDB");
    }
    return client.db(dbName);
  } catch (error) {
    console.error("Error connecting to MongoDB", error);
  }
};

const closeDatabaseConnectionMongo = async () => {
  try {
    if (client && client.topology && client.topology.isConnected()) {
      await client.close();
      console.log("Closed MongoDB connection");
    }
  } catch (error) {
    console.error("Error closing MongoDB connection", error);
  }
};

module.exports = { connectToDatabaseMongo, closeDatabaseConnectionMongo };
