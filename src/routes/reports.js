// import express from "express";
// const router = express.Router();

// // Example route
// router.get("/", (req, res) => {
//     res.send("Reports route working");
// });

// export default router;

// server/src/routes/reports.js
import express from "express";
import { getStockSnapshot } from "../services/stock.js";
const router = express.Router();

router.get("/stock", async (_req, res) => {
  try { res.json(await getStockSnapshot()); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
