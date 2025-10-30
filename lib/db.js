import { MongoClient } from "mongodb";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "products.json");

let cached = global._mongoClientPromise;

export async function connectToDatabase() {
  const uri = process.env.MONGO_URI;
  if (!uri) return { db: null, useJson: true };

  if (!cached) {
    const client = new MongoClient(uri);
    cached = client.connect();
    global._mongoClientPromise = cached;
  }
  const client = await cached;
  const db = client.db(); // default DB from URI
  return { db, useJson: false };
}

export function readJsonProducts() {
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

export function writeJsonProducts(products) {
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
}
