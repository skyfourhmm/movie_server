import kkphimConfig from "./kkphim.config.js";

const kkphimEndpoints = {
  listNewPhim: ({ pageId }) =>
    kkphimConfig.getUrl("danh-sach/phim-moi-cap-nhat?page=", pageId),
  findPhim: ({ slugMovie }) => kkphimConfig.getUrl("phim/", slugMovie),
  listGenres: ({ typeMovie }) =>
    kkphimConfig.getUrl("v1/api/danh-sach/", typeMovie),
  findSimilarNames: ({ key, limit }) =>
    kkphimConfig.getUrl("v1/api/tim-kiem", key, limit || 10),
};

export default kkphimEndpoints;
