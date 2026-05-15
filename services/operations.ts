import api from "./api";
import { Operation } from "@/types/Operation";

export const getOperations = async (): Promise<Operation[]> => {
    const res = await api.get("/operations");
    return res.data;
};