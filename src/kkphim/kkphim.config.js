import { env } from "../configs/environment.js";

const getUrl = (endpoint, params, limit) => {
  if (limit) {
    return `${env.KKPHIM_BASE_URL}${endpoint}?keyword=${params}&limit=${limit}`;
  }
  return `${env.KKPHIM_BASE_URL}${endpoint}${params}`;
};

export default { getUrl };
