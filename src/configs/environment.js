import "dotenv/config";

export const env = {
  MONGODB_URL: process.env.MONGODB_URL,
  TOKEN_SECRET_KEY: process.env.TOKEN_SECRET_KEY,
  PORT: process.env.PORT,
  KKPHIM_BASE_URL: process.env.KKPHIM_BASE_URL,
  APP_HOST: process.env.APP_HOST,
  DATABASE_NAME: process.env.DATABASE_NAME,
};
