import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET as string;

/**
 * Generates a JWT token containing the user information.
 * The token is signed with the JWT_SECRET and has an expiration time of 15 days.
 * @param {any} user - The user information to be included in the token.
 * @returns {string} - The generated JWT token.
 */
export const generateToken = (user: any) => {
  return jwt.sign({ user }, JWT_SECRET, { expiresIn: "15d" });
};
