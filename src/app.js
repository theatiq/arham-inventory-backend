// import express from "express";
// import cors from "cors";
// import products from "./routes/products.js";
// import movements from "./routes/movements.js";
// import reports from "./routes/reports.js";

// // import movements from "./routes/movements.js";



// const app = express();
// app.use(cors());
// app.use(express.json());

// app.use("/api/products", products);
// app.use("/api/movements", movements);
// app.use("/api/reports", reports);

// app.get("/", (req, res) => {
//     res.send("Backend is running 🚀");
// });

// app.listen(4000, () => console.log("✅ API running on http://localhost:4000"));


// server/src/app.js
// import express from "express";
// import cors from "cors";
// import products from "./routes/products.js";
// import movements from "./routes/movements.js";
// import reports from "./routes/reports.js";

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.use("/api/products", products);
// app.use("/api/movements", movements);
// app.use("/api/reports", reports);
// app.get("/", (req, res) => {
//     res.send("Backend is running 🚀");
// });

// app.listen(4000, () => console.log("API on http://localhost:4000"));

// server/src/app.js
import express from "express";
import cors from "cors";
import products from "./routes/products.js";
import movements from "./routes/movements.js";
import reports from "./routes/reports.js";
import { dbConnect } from "./db.js"; // <-- import your DB connect function

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/products", products);
app.use("/api/movements", movements);
app.use("/api/reports", reports);

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Start server only after DB connection
const startServer = async () => {
  try {
    await dbConnect(); // <-- connect to MongoDB
    app.listen(4000, () =>
      console.log("✅ API running on http://localhost:4000")
    );
  } catch (err) {
    console.error("❌ Failed to connect to DB", err);
    process.exit(1);
  }
};

startServer();
