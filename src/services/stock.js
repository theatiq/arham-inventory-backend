// server/src/services/stock.js
import { ObjectId } from "mongodb";
import { dbConnect } from "../db.js";

// compute on-hand qty for ONE product
export const getOnHandQty = async (productId) => {
  const db = await dbConnect();
  const agg = await db.collection("stock_movements").aggregate([
    { $match: { productId: new ObjectId(productId) } },
    { $group: {
        _id: null,
        qty: {
          $sum: {
            $switch: {
              branches: [
                { case: { $in: ["$type", ["IN","RETURN_IN"]] }, then: "$qty" },
                { case: { $in: ["$type", ["OUT","RETURN_OUT","DAMAGE"]] }, then: { $multiply: ["$qty", -1] } },
              ],
              default: 0
            }
          }
        }
      }
    }
  ]).toArray();
  return agg[0]?.qty ?? 0;
};

// product-wise current stock list
export const getStockSnapshot = async () => {
  const db = await dbConnect();
  return db.collection("stock_movements").aggregate([
    { $group: {
      _id: "$productId",
      qty: {
        $sum: {
          $switch: {
            branches: [
              { case: { $in: ["$type", ["IN","RETURN_IN"]] }, then: "$qty" },
              { case: { $in: ["$type", ["OUT","RETURN_OUT","DAMAGE"]] }, then: { $multiply: ["$qty", -1] } },
            ],
            default: 0
          }
        }
      }
    }},
    { $lookup: { from: "products", localField: "_id", foreignField: "_id", as: "product" } },
    { $unwind: "$product" },
    { $project: {
      productId: "$product._id",
      productCode: "$product.productId",
      name: "$product.name",
      categoryId: "$product.categoryId",
      companyId: "$product.companyId",
      price: "$product.price",
      cost: "$product.cost",
      qty: 1,
      valueAtCost: { $multiply: ["$product.cost", "$qty"] },
      valueAtPrice:{ $multiply: ["$product.price","$qty"] }
    }},
    { $sort: { name: 1 } }
  ]).toArray();
};
