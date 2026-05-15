import api from "./api";

export const getCountriesBenchmark = async () => {
    const res = await api.get("/benchmark/countries");
    return res.data;
};

export const getTypesBenchmark = async () => {
    const res = await api.get("/benchmark/types");
    return res.data;
};

export const getSectorsBenchmark = async () => {
    const res = await api.get("/benchmark/sectors");
    return res.data;
};