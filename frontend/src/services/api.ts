import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api",
});

export function loginUser(tenant: string, username: string, password: string) {
    return api.post(
        "/users/login",
        { username, password },
        {
            headers: { "x-tenant": tenant },
        }
    );
}   

export function getClinics() {
    return api.get("/clinics");
}
