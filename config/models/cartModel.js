import db from "../config/db.js";

export const getCartItems = async (userId) => {
  const [rows] = await db.promise().query("SELECT * FROM cart WHERE user_id = ?", [userId]);
  return rows;
};
