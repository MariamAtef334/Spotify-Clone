import axios from "axios";
import { demoPlaylists, demoFeatured, demoTracksFor, demoRelatedArtists, demoUser } from "../demoData";

const authEndpoint = "https://accounts.spotify.com/authorize?";
const clientId = "ee57bcdbb1c340f6849ce75e8bbd86c1";
const redirectUri = "http://localhost:3000/";
const scopes = ["user-library-read", "playlist-read-private"];

export const loginEndpoint = `${authEndpoint}client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scopes.join(
  "%20"
)}&response_type=token&show_dialog=true`;

const apiClient = axios.create({
  baseURL: "https://api.spotify.com/v1/",
});
// export const setClientToken=(token)=>{
// apiClient.interceptors.request.use(async function (config){
//   config.headers.Authorization="Bearer" + token;
// return config;
// })
// };
export const setClientToken = (token) => {
  apiClient.interceptors.request.use(async function (config) {
    config.headers.Authorization = "Bearer " + token;
    return config;
  });
};

// Sample-data mode: used only when there is no Spotify token, so the
// interface can be explored without signing in.
let demoMode = false;

function demoResponse(config) {
  const url = (config.url || "").replace(/^\/+/, "");
  let data = {};
  if (url === "me") {
    data = demoUser;
  } else if (url.indexOf("me/playlists") === 0) {
    data = { items: demoPlaylists };
  } else if (url.indexOf("playlists/") === 0) {
    data = { items: demoTracksFor(url.split("/")[1]) };
  } else if (url.indexOf("browse/featured-playlists") === 0) {
    data = { playlists: { items: demoFeatured } };
  } else if (url.indexOf("artists/") === 0) {
    data = { artists: demoRelatedArtists };
  }
  return Promise.resolve({ data, status: 200, statusText: "OK", headers: {}, config });
}

export function setDemoMode(on) {
  demoMode = on;
  if (on) {
    apiClient.defaults.adapter = demoResponse;
  }
}

export function isDemoMode() {
  return demoMode;
}

export default apiClient;
