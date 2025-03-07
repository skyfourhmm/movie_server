import { env } from "./environment.js";

import { MongoClient } from "mongodb";

let databaseIntance = null;
const client = new MongoClient(env.MONGODB_URL);

export const CONECT_DATA = async () => {
  await client.connect();
  databaseIntance = client.db(env.DATABASE_NAME);
};

export const GET_DATA = () => {
  if (!databaseIntance) {
    throw new Error("Call connect before requesting data");
  }
  return databaseIntance;
};

export const CLOSE_DATA = async () => {
  await client.close();
};
