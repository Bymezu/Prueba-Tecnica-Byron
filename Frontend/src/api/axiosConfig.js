import axios from "axios";

// Acá se configura la instancia de axios con la URL base de la API
const api = axios.create({
  baseURL: "http://localhost:5245/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
