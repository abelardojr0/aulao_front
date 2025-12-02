
const API_URL = "http://localhost:3000";

function getToken() {
  return localStorage.getItem("token");
}

window.API_URL = API_URL;
window.getToken = getToken;
