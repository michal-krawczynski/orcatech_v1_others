import axios from "axios"
import keycloak from "./keycloak"

const api = axios.create({
    baseURL: "http://localhost:8001/api",
    withCredentials: true,
})

// dodaj token do nagłówków
api.interceptors.request.use((config) => {
    if (keycloak.authenticated && keycloak.token) {
        config.headers.Authorization = `Bearer ${keycloak.token}`
    }
    return config
})

export default api
