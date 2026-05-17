import axios from "axios";
import Cookies from "js-cookie";

const api = axios.create({
  baseURL: "https://airbnbnew.cybersoft.edu.vn/api",
});

api.interceptors.request.use((config) => {
  const tokenFromLocalStorage =
    localStorage.getItem("accessToken") || Cookies.get("token");
  config.headers = {
    ...config.headers,
    tokenCybersoft:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCA5MSIsIkhldEhhblN0cmluZyI6IjAyLzA5LzIwMjYiLCJIZXRIYW5UaW1lIjoiMTc4ODMwNzIwMDAwMCIsIm5iZiI6MTc1OTk0MjgwMCwiZXhwIjoxNzg4NDU0ODAwfQ.3f2gLYDZla_lDH4GWmfgSe9Il_QHrpoHIWhW6FSKTi8",

    token: tokenFromLocalStorage,
  };

  return config;
});

api.interceptors.response.use((response) => {
  const { data } = response;
  // if (response.status !== 200 || data.statusCode !== 200) {
  //   toast.error("Co loi xay ra!");
  // }
  return data;
});

export default api;
