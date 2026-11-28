
import React, { useState } from "react";
import {
    Box,
    Paper,
    Typography,
    TextField,
    MenuItem,
    Button,
    Alert,
    CircularProgress
} from "@mui/material";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import apiServices from "../api/api";

const AddLeadForm = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        status: "New",
        assignedTo: "",
        company: ""
    });


    const [errorMessage, setErrorMessage] = useState("");


    const {
        data: companiesData,
        isLoading: companiesLoading,
        isError: Error
    } = useQuery({
        queryKey: ["companies-dropdown"],
        queryFn: () => apiServices.getAllCompaniesData()
    });



    const {
        data: usersData,
        isLoading: usersLoading
    } = useQuery({
        queryKey: ["users-dropdown"],
        queryFn: () =>
            apiServices.getAllUsersData()
    });

    const companies =
        companiesData?.company || [];

    const users =
        usersData?.users || [];


    const { mutate, isPending } = useMutation({
        mutationFn: apiServices.createLeadData,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["leads"]
            });

            navigate("/leads");
        },

       onError: (error) => {
        console.log("Create Lead Error:", error);
        console.log("Error Response:", error?.response?.data);

        const message =
            error?.response?.data?.message ||
            error?.message ||
            "Failed to create lead";

        setErrorMessage(message);
    }
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setErrorMessage("");
        if (!formData.name.trim() ||
            !formData.email.trim() ||
            !formData.phone.trim()) {
            setErrorMessage("Name, email and phone are required");
            return;
        }

        const payload = {
            ...formData,
            name: formData.name.trim(),
            email: formData.email.trim().toLowerCase(),
            phone: formData.phone.trim(),
            company: formData.company || null,
            assignedTo: formData.assignedTo || null
        };

        mutate(payload);
    };

    const handleCancel = () => {
        navigate("/leads");
    };

    return (
        <Box sx={{ maxWidth: 750, mx: "auto", p: 2 }}>

            <Paper elevation={3} sx={{ p: 3 }}>

                <Typography variant="h5" fontWeight="bold" mb={3}>
                    Add Lead
                </Typography>

                {errorMessage && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {errorMessage}
                    </Alert>
                )}

                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2.5
                    }}
                >


                    <TextField
                        label="Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        fullWidth
                        required
                    />


                    <TextField
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        fullWidth
                        required
                    />


                    <TextField
                        label="Phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        fullWidth
                        required
                    />


                    <TextField
                        select
                        label="Status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        fullWidth
                    >
                        {["New", "Contacted", "Qualified", "Lost"].map(
                            (status) => (
                                <MenuItem key={status} value={status}>
                                    {status}
                                </MenuItem>
                            )
                        )}
                    </TextField>


                    <TextField
                        select
                        label="Assigned To"
                        name="assignedTo"
                        value={formData.assignedTo}
                        onChange={handleChange}
                        fullWidth
                    disabled={usersLoading}
                    >
                        <MenuItem value="">
                            Unassigned
                        </MenuItem>

                        {users.map((user) => (
                            <MenuItem key={user._id} value={user._id}>
                                {user.name} ({user.email})
                            </MenuItem>
                        ))}
                    </TextField>


                    <TextField
                        select
                        label="Company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        fullWidth
                        disabled={companiesLoading}
                    >
                        <MenuItem value="">
                            No Company
                        </MenuItem>

                        {companies.map((company) => (
                            <MenuItem
                                key={company._id}
                                value={company._id}
                            >
                                {company.companyName}
                            </MenuItem>
                        ))}
                    </TextField>


                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            gap: 2,
                            mt: 2
                        }}
                    >
                        <Button
                            variant="outlined"
                            color="inherit"
                            onClick={handleCancel}
                            disabled={isPending}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            variant="contained"
                            disabled={isPending}
                        >
                            {isPending ? (
                                <CircularProgress size={24} color="inherit" />
                            ) : (
                                "Save"
                            )}
                        </Button>
                    </Box>

                </Box>
            </Paper>
        </Box>
    );
};

export default AddLeadForm;
