import responeHandler from "../handlers/respone.handler.js";
import kkPhimApi from "../kkphim/kkphim.api.js";

const getListNewPhim = async (req, res) => {
  try {
    const { pageId } = req.params;

    const response = await kkPhimApi.listNewPhim({ pageId });

    return responeHandler.ok(res, response);
  } catch {
    return responeHandler.error(res);
  }
};

const getDetailPhim = async (req, res) => {
  try {
    const { slugMovie } = req.params;

    const response = await kkPhimApi.findPhim({ slugMovie });

    return responeHandler.ok(res, response);
  } catch {
    return responeHandler.error(res);
  }
};

const getGenres = async (req, res) => {
  try {
    const { typeMovie } = req.params;

    const response = await kkPhimApi.listGenres({ typeMovie });

    return responeHandler.ok(res, response);
  } catch {
    return responeHandler.error(res);
  }
};

const getFindSimilarNames = async (req, res) => {
  try {
    const key = req.query.key;
    const limit = req.query.limit;

    const response = await kkPhimApi.findSimilarNames({ key, limit });

    return responeHandler.ok(res, response);
  } catch {
    return responeHandler.error(res);
  }
};

export default {
  getListNewPhim,
  getDetailPhim,
  getGenres,
  getFindSimilarNames,
};
