import * as http from "http";
import {
  getFilterEpisodes,
  getListEpisodes,
} from "./controllers/podcasts-controller.js";
import { Routes } from "./routes/routes.js";
import { HttpMethod } from "./utils/http-methods.js";

export const app = async (
  request: http.IncomingMessage,
  response: http.ServerResponse
) => {
  const baseURL = request.url?.split("?")[0];

  if (request.method === HttpMethod.GET && baseURL === Routes.LIST) {
    await getListEpisodes(request, response);
  }
  if (request.method === HttpMethod.GET && baseURL === Routes.EPISODE) {
    await getFilterEpisodes(request, response);
  }
};
