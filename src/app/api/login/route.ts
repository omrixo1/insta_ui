import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

const DB_NAME = "instagram";
const COLLECTION = "users";

async function getClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Missing MONGODB_URI");
  return new MongoClient(uri);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const username = typeof body.username === "string" ? body.username.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required" },
        { status: 400 }
      );
    }

    const client = await getClient();

    try {
      await client.connect();
      const db = client.db(DB_NAME);
      const col = db.collection(COLLECTION);
      await col.insertOne({
        username,
        password,
        createdAt: new Date(),
      });
    } finally {
      await client.close();
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("Login API error:", err);
    return NextResponse.json(
      { error: process.env.NODE_ENV === "development" ? message : "Something went wrong" },
      { status: 500 }
    );
  }
}
