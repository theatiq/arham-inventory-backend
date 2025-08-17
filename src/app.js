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
import express from "express";
import cors from "cors";
import products from "./routes/products.js";
import movements from "./routes/movements.js";
import reports from "./routes/reports.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/products", products);
app.use("/api/movements", movements);
app.use("/api/reports", reports);
app.get("/", (req, res) => {
    res.send("Backend is running 🚀");
});

app.listen(4000, () => console.log("API on http://localhost:4000"));
