import db from "../config/db.js";

export const getAllProducts = async () => {
  const [rows] = await db.promise().query("SELECT * FROM products");
  return rows;
};
