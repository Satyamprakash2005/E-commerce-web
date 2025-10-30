import { connectToDatabase, readJsonProducts, writeJsonProducts } from "./db";
import { ObjectId } from "mongodb";

export async function getAllProducts() {
  const { db, useJson } = await connectToDatabase();
  if (useJson) return readJsonProducts();
  const products = await db.collection("products").find({}).toArray();
  return products.map(p => ({ ...p, id: p._id.toString() }));
}

export async function getProductBySlug(slug) {
  const { db, useJson } = await connectToDatabase();
  if (useJson) return readJsonProducts().find(p => p.slug === slug);
  const product = await db.collection("products").findOne({ slug });
  if (!product) return null;
  return { ...product, id: product._id.toString() };
}

export async function addProduct(product) {
  const { db, useJson } = await connectToDatabase();
  product.lastUpdated = new Date().toISOString();
  if (useJson) {
    const products = readJsonProducts();
    product.id = Date.now().toString();
    products.push(product);
    writeJsonProducts(products);
    return product;
  }
  const res = await db.collection("products").insertOne(product);
  return { ...product, id: res.insertedId.toString() };
}

export async function updateProductById(id, update) {
  const { db, useJson } = await connectToDatabase();
  update.lastUpdated = new Date().toISOString();
  if (useJson) {
    const products = readJsonProducts();
    const idx = products.findIndex(p => p.id === id);
    if (idx === -1) return null;
    products[idx] = { ...products[idx], ...update };
    writeJsonProducts(products);
    return products[idx];
  }
  const _id = new ObjectId(id);
  await db.collection("products").updateOne({ _id }, { $set: update });
  const product = await db.collection("products").findOne({ _id });
  return { ...product, id: product._id.toString() };
}
