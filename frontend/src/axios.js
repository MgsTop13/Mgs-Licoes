import axios from 'axios';
const ur1 = "https://backendlicoes.onrender.com/"
const api = axios.create({
    baseURL: "http://localhost:5010"
});

export default api;