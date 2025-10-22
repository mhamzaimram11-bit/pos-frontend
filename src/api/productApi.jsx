import axiosInstance from "./axiosInstance";

export const getProducts = async () => {
  const res = await axiosInstance.get("/products/all");
  return res.data;
};

export const checkout = async (products) => {
  return await axiosInstance.post("/payments/checkout", { products });
};