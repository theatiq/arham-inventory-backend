// products.js
// import express from "express";

// const router = express.Router();

// router.get("/", (req, res) => {
//     res.send("Products route works!");
// });

// export default router; // ✅ default export


// server/src/routes/products.js
import express from "express";
import { ObjectId } from "mongodb";
import { dbConnect } from "../db.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const db = await dbConnect();
    const now = new Date();
    const doc = { ...req.body, createdAt: now, updatedAt: now, active: true };
    await db.collection("products").insertOne(doc);
    res.status(201).json(doc);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.get("/", async (_req, res) => {
  try {
    const db = await dbConnect();
    const list = await db.collection("products")
      .find({ active: true }).sort({ name: 1 }).toArray();
    res.json(list);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.get("/:id", async (req, res) => {
  try {
    const db = await dbConnect();
    const product = await db.collection("products")
      .findOne({ _id: new ObjectId(req.params.id) });
    res.json(product);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.put("/:id", async (req, res) => {
  try {
    const db = await dbConnect();
    const { value } = await db.collection("products").findOneAndUpdate(
      { _id: new ObjectId(req.params.id) },
      { $set: { ...req.body, updatedAt: new Date() } },
      { returnDocument: "after" }
    );
    res.json(value);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
