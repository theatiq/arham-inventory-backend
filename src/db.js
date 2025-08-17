// server/src/db.js
// import { MongoClient } from "mongodb";

// const uri = "mongodb://127.0.0.1:27017";
// const client = new MongoClient(uri);
// export const dbConnect = async () => {
//   if (!client.topology?.isConnected()) await client.connect();
//   return client.db("inventory_local");
// };

// server/src/db.js
import { MongoClient } from "mongodb";

const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

export const dbConnect = async () => {
  try {
    if (!client.topology?.isConnected()) {
      await client.connect();
      console.log("✅ DB connected to inventory_local");
    }
    return client.db("inventory_local");
  } catch (err) {
    console.error("❌ Failed to connect to DB:", err);
    process.exit(1); // exit process if connection fails
  }
};
