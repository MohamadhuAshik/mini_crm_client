import axios from "axios"
import axiosInstance from "./axiosInstense";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api/v1"

const loginUser = async (payload) => {
    try {

        const response = await axios.post(`${API_URL}/user/login`, payload);
        return response.data;
    } catch (err) {
        console.log(err)
        throw err
    }
};

const signupUser = async (payload) => {
    try {

        const response = await axios.post(`${API_URL}/user/signup`, payload);
        return response.data;
    } catch (err) {
        console.log(err)
        throw err
    }

};

const getProfile = async () => {
    try {
        const response = await axiosInstance.get(`${API_URL}/user/getprofile`);
        return response?.data;
    } catch (err) {
        console.log(err)
        throw err
    }

};


const getAllLeadsData = async ({ page, limit, search, status } = {}) => {
    try {
        const response = await axiosInstance.get(`${API_URL}/lead/getAllLeads`, {
            params: {
                page,
                limit,
                search,
                status
            }
        })
        return response.data
    } catch (err) {
        console.log(err)
        throw err;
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
       
        return response.data
    } catch (err) {
        console.log(err)
        throw err;
    }
}
const getCompaniesData = async (id) => {
    try {
        const response = await axiosInstance.get(`${API_URL}/company/getCompanyDetails/${id}`)
      
        return response.data
    } catch (err) {
        console.log(err)
        throw err;
    }
}
const getLeadData = async (id) => {
    try {
        const response = await axiosInstance.get(`${API_URL}/lead/getLeadDetails/${id}`)
        
        return response.data
    } catch (err) {
        console.log(err)
        throw err;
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
       
        return response.data
    } catch (err) {
        console.log(err)
        throw err;
    }
}
const createCompanyData = async (payload) => {
    try {
        const response = await axiosInstance.post(`${API_URL}/company/createCompany`, payload)
        return response.data
    } catch (err) {
        console.log(err)
        throw err;
    }
}
const createLeadData = async (payload) => {
    try {
        const response = await axiosInstance.post(`${API_URL}/lead/createLead`, payload)
        return response.data
    } catch (err) {
        console.log(err)
        throw err;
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

const getAllTaskData = async ({ page, limit, search } = {}) => {
    try {
        const response = await axiosInstance.get(`${API_URL}/task/getAllTasks`, {
            params: {
                page,
                limit,
                search
            }
        })
      
        return response.data
    } catch (err) {
        console.log(err)
        throw err;
    }
}
const createTaskData = async (payload) => {
    try {
        const response = await axiosInstance.post(`${API_URL}/task/createTask`, payload)
        return response.data
    } catch (err) {
        console.log(err)
        throw err;
    }
}


const getLeadAssignedUserData = async (id) => {
    try {
        const response = await axiosInstance.get(`${API_URL}/lead/getLeadAssignedUser/${id}`)
        
        return response.data
    } catch (err) {
        console.log(err)
        throw err;
    }
}

const getTaskData = async (id) => {
    try {
        const response = await axiosInstance.get(`${API_URL}/task/getTaskDetails/${id}`)
        
        return response.data
    } catch (err) {
        console.log(err)
        throw err;
    }
}
const updateTaskData = async (payload) => {
    try {
        const response = await axiosInstance.put(`${API_URL}/task/updateTask/${payload?.id}`, payload.updatedData)
        return response.data
    } catch (err) {
        console.log(err)
        throw err;
    }
}

const getDashboardStats = async () => {
    try {
        const response = await axiosInstance.get(`${API_URL}/dashboard/getDashboardData`)
        return response.data

    } catch (err) {
        throw err
    }
}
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
    deleteLeadData,
    getAllTaskData,
    createTaskData,
    getLeadAssignedUserData,
    getTaskData,
    updateTaskData,
    getDashboardStats
}

export default apiServices