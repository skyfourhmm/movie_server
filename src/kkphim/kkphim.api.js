import axiosClient from "../axios/axios.client.js";
import kkphimEndpoints from "./kkphim.endpoints.js";

const kkphimApi = {
  listNewPhim: async ({ pageId }) =>
    await axiosClient.get(kkphimEndpoints.listNewPhim({ pageId })),
  findPhim: async ({ slugMovie }) =>
    await axiosClient.get(kkphimEndpoints.findPhim({ slugMovie })),
  listGenres: async ({ typeMovie }) =>
    await axiosClient.get(kkphimEndpoints.listGenres({ typeMovie })),
  findSimilarNames: async ({ key, limit }) =>
    await axiosClient.get(kkphimEndpoints.findSimilarNames({ key, limit })),
};

export default kkphimApi;
