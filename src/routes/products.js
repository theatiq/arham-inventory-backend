// import express from "express";
// import { ObjectId } from "mongodb";
// import { dbConnect } from "../db.js";

// const router = express.Router();

// router.post("/", async (req, res) => {
//   try {
//     const db = await dbConnect();
//     const now = new Date();
//     const doc = { ...req.body, createdAt: now, updatedAt: now, active: true };
//     await db.collection("products").insertOne(doc);
//     res.status(201).json(doc);
//   } catch (e) { res.status(500).json({ error: e.message }); }
// });

// router.get("/", async (_req, res) => {
//   try {
//     const db = await dbConnect();
//     const list = await db.collection("products")
//       .find({ active: true }).sort({ name: 1 }).toArray();
//     res.json(list);
//   } catch (e) { res.status(500).json({ error: e.message }); }
// });

// router.get("/:id", async (req, res) => {
//   try {
//     const db = await dbConnect();
//     const product = await db.collection("products")
//       .findOne({ _id: new ObjectId(req.params.id) });
//     res.json(product);
//   } catch (e) { res.status(500).json({ error: e.message }); }
// });

// router.put("/:id", async (req, res) => {
//   try {
//     const db = await dbConnect();
//     const { value } = await db.collection("products").findOneAndUpdate(
//       { _id: new ObjectId(req.params.id) },
//       { $set: { ...req.body, updatedAt: new Date() } },
//       { returnDocument: "after" }
//     );
//     res.json(value);
//   } catch (e) { res.status(500).json({ error: e.message }); }
// });

// export default router;

import express from "express";
import { dbConnect } from "../db.js";

const router = express.Router();

// POST /api/products - Add new product
router.post("/", async (req, res) => {
  try {
    const db = await dbConnect();
    const product = req.body;

    // Basic validation
    if (!product.productId || !product.name || !product.price) {
      return res.status(400).json({ error: "Product ID, Name & Price required" });
    }

    const result = await db.collection("products").insertOne(product);
    res.status(201).json({ message: "✅ Product added", productId: result.insertedId });
  } catch (err) {
    console.error("❌ Error adding product:", err);
    res.status(500).json({ error: "Failed to add product" });
  }
});

export default router;
