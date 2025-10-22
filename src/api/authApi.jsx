import axiosInstance from "./axiosInstance";

export const send_code = async (email) => {
  const res = await axiosInstance.post("/auth/send_code", {
    email,
  });
  return res.data;
};

export const verify_code = async ( email, code) => {
  const res = await axiosInstance.post("/auth/verify_code", {
    email,
    code,
  });
  return res.data;
};

export const register = async (name, email, password) => {
  const res = await axiosInstance.post("/auth/signup", {
    name,
    email,
    password,
  });
  return res.data;
};

export const login = async (email, password) => {
  const response = await axiosInstance.post("/auth/login", {
    email,
    password,
  });
  return response.data;
};

export const getDetails = async () => {
  const res = await axiosInstance.get("/auth/details");
  return res.data;
};



