// src/routes/movements.js
// import express from "express";

// const router = express.Router();

// // your routes here...
// router.get("/", (req, res) => {
//   res.send("Movements route working");
// });

// export default router;

// server/src/routes/movements.js
import express from "express";
import { ObjectId } from "mongodb";
import { dbConnect } from "../db.js";
import { getOnHandQty } from "../services/stock.js";

const router = express.Router();

router.post("/", async (req, res) => {
  // { productId, type, qty, unitPrice, note }
  try {
    const db = await dbConnect();
    const now = new Date();
    const doc = { ...req.body, productId: new ObjectId(req.body.productId), at: now };
    await db.collection("stock_movements").insertOne(doc);

    // update average cost on IN / RETURN_IN
    if (["IN","RETURN_IN"].includes(doc.type)) {
      const product = await db.collection("products")
        .findOne({ _id: doc.productId });
      const oldQty = await getOnHandQty(doc.productId);
      const newQty = oldQty + doc.qty;
      const newCost = newQty > 0
        ? ((oldQty * (product.cost ?? 0)) + (doc.qty * (doc.unitPrice ?? 0))) / newQty
        : (product.cost ?? 0);
      await db.collection("products").updateOne(
        { _id: doc.productId },
        { $set: { cost: Number(newCost.toFixed(4)), updatedAt: now } }
      );
    }

    res.status(201).json(doc);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.get("/history/:productId", async (req, res) => {
  try {
    const db = await dbConnect();
    const list = await db.collection("stock_movements")
      .find({ productId: new ObjectId(req.params.productId) })
      .sort({ at: -1 }).toArray();
    res.json(list);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
