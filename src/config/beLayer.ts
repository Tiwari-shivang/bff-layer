import axios from "axios";

export const beClient = axios.create({
    baseURL: 'http://localhost:8080/',
    withCredentials: true
})