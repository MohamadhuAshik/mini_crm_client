import axios from "axios"
import axiosInstance from "./axiosInstense";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api/v1"

const loginUser = async (payload) => {
    console.log("payload", payload)
    const response = await axios.post(`${API_URL}/user/login`, payload);
    return response.data;
};

const signupUser = async (payload) => {
    console.log("payload", payload)
    const response = await axios.post(`${API_URL}/user/signup`, payload);
    return response.data;
};

const getProfile = async () => {
    const response = await axiosInstance.get(`${API_URL}/user/getprofile`);
    return response?.data;
};


const getAllLeadsData = async ({ page, limit, search } = {}) => {
    try {
        const response = await axiosInstance.get(`${API_URL}/lead/getAllLeads`, {
            params: {
                page,
                limit,
                search
            }
        })
        return response.data
    } catch (err) {
        console.log(err)
        return err
    }
}
const getAllCompaniesData = async ({ page, limit, search } = {}) => {
    try {
        const response = await axiosInstance.get(`${API_URL}/company/getAllCompany`, {
            params: {
                page,
                limit,
                search
            }
        })
        console.log("response.data", response.data)
        return response.data
    } catch (err) {
        console.log(err)
        return err
    }
}
const getCompaniesData = async (id) => {
    try {
        const response = await axiosInstance.get(`${API_URL}/company/getCompanyDetails/${id}`)
        console.log("response.data", response.data)
        return response.data
    } catch (err) {
        console.log(err)
        return err
    }
}
const getLeadData = async (id) => {
    try {
        const response = await axiosInstance.get(`${API_URL}/lead/getLeadDetails/${id}`)
        console.log("response.data", response.data)
        return response.data
    } catch (err) {
        console.log(err)
        return err
    }
}
const getAllUsersData = async ({ page, limit, search } = {}) => {
    try {
        const response = await axiosInstance.get(`${API_URL}/user/getAllUsers`, {
            params: {
                page,
                limit,
                search
            }
        })
        console.log("response.data", response.data)
        return response.data
    } catch (err) {
        console.log(err)
        return err
    }
}
const createCompanyData = async (payload) => {
    try {
        const response = await axiosInstance.post(`${API_URL}/company/createCompany`, payload)
        return response.data
    } catch (err) {
        console.log(err)
        return err
    }
}
const createLeadData = async (payload) => {
    try {
        const response = await axiosInstance.post(`${API_URL}/lead/createLead`, payload)
        return response.data
    } catch (err) {
        console.log(err)
        return err
    }
}
const updateLeadData = async (payload) => {
    try {
        const response = await axiosInstance.put(`${API_URL}/lead/updateLead/${payload?.id}`, payload.updatedData)
        return response.data
    } catch (err) {
        console.log(err)
        return err
    }
}
const updataCompanyData = async (payload) => {
    try {
        const response = await axiosInstance.put(`${API_URL}/company/updateCompany/${payload?.id}`, payload.updatedData)
        return response.data
    } catch (err) {
        console.log(err)
        return err
    }
}
const deleteCompanyData = async (id) => {
    try {
        const response = await axiosInstance.delete(
            `${API_URL}/company/deleteCompany/${id}`
        );

        return response.data;
    } catch (error) {
        throw error;
    }
};
const deleteLeadData = async (id) => {
    try {
        const response = await axiosInstance.delete(
            `${API_URL}/lead/deleteLead/${id}`
        );

        return response.data;
    } catch (error) {
        throw error;
    }
};
const apiServices = {
    loginUser,
    signupUser, getProfile,
    getAllCompaniesData,
    createCompanyData,
    getAllLeadsData,
    createLeadData,
    getAllUsersData,
    getCompaniesData,
    getLeadData,
    updateLeadData,
    updataCompanyData,
    deleteCompanyData,
    deleteLeadData
}

export default apiServices