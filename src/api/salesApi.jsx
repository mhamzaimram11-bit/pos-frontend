import axiosInstance from "./axiosInstance";

export const getAllSales = async () => {
  const res = await axiosInstance.get("payments/allInvoices");
  return res.data;
};


