import axios from "axios"

const api = axios.create({baseURL:"http://localhost:3000"})

api.interceptors.request.use((config)=>{
    const token = localStorage.getItem("token")
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

export default api


api.interceptors.response.use(
    (response) => response,
    (error) => {
        const isLoginRequest = error.config?.url?.includes("/api/auth/");
        if (error.response?.status === 401 && !isLoginRequest) {
            localStorage.removeItem("token");
            window.location.assign("/login");
        }
        return Promise.reject(error);
    }
)
