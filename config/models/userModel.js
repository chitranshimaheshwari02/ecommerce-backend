import db from "../config/db.js";
import bcrypt from "bcryptjs";

export const createUser = async (email, password) => {
  const hashed = await bcrypt.hash(password, 10);
  return db.promise().query("INSERT INTO users (email, password) VALUES (?, ?)", [email, hashed]);
};

export const findUserByEmail = async (email) => {
  const [rows] = await db.promise().query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};
