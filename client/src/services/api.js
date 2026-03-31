import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
});

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    localStorage.setItem("ams_token", token);
  } else {
    delete api.defaults.headers.common.Authorization;
    localStorage.removeItem("ams_token");
  }
};

const savedToken = localStorage.getItem("ams_token");
if (savedToken) {
  setAuthToken(savedToken);
}

export default api;
