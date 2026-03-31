import { Scope } from "@nestjs/common";
import axios from "axios";

export const beClient = {
    provide: 'beClient',
    useFactory: (req: any) => {
        const axiosInstance = axios.create({
            baseURL: 'http://localhost:8080',
            withCredentials: true
        })

        axiosInstance.interceptors.request.use((config) => {
            config.headers['Cookie'] = req.headers.cookie;
            return config;
        })
        return axiosInstance;
    },
    scope: Scope.REQUEST,
    inject: ['REQUEST']
}