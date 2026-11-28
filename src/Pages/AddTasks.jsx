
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
import { useEffect } from "react";

const AddTasks = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        lead: "",
        assignedTo: "",
        dueDate: ""
    });


    const [errorMessage, setErrorMessage] = useState("");





    const {
        data: leadData,
        isLoading: leadsLoading
    } = useQuery({
        queryKey: ["leads-dropdown"],
        queryFn: () =>
            apiServices.getAllLeadsData()
    });


    const leads =
        leadData?.data || [];


    const { mutate, isPending } = useMutation({
        mutationFn: apiServices.createTaskData,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["tasks"]
            });

            navigate("/tasks");
        },

        onError: (error) => {
            setErrorMessage(
                error?.response?.data?.message ||
                "Failed to create lead"
            );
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
        if (!formData.title.trim() ||
            !formData.description.trim() ||
            !formData.dueDate.trim() || !formData.lead.trim() || !formData.assignedTo.trim()) {
            setErrorMessage("title, description and dueDate and lead and assignedTo are required");
            return;
        }

        const payload = {
            ...formData,
            title: formData.title.trim(),
            description: formData.description.trim().toLowerCase(),
            dueDate: formData.dueDate.trim(),
            lead: formData.lead || null,
            assignedTo: formData.assignedTo || null
        };

        mutate(payload);
    };

    const handleCancel = () => {
        navigate("/tasks");
    };




    const {
        data: assignedUserData,
        isLoading: assignedUserLoading
    } = useQuery({
        queryKey: ["lead-assigned-user", formData.lead],
        queryFn: () =>
            apiServices.getLeadAssignedUserData(formData.lead),
        enabled: !!formData.lead
    });


    useEffect(() => {
        if (assignedUserData?.data?._id) {
            setFormData((prev) => ({
                ...prev,
                assignedTo: assignedUserData.data._id
            }));
        } else {
            setFormData((prev) => ({
                ...prev,
                assignedTo: ""
            }));
        }
    }, [assignedUserData]);
    return (
        <Box sx={{ maxWidth: 750, mx: "auto", p: 2 }}>

            <Paper elevation={3} sx={{ p: 3 }}>

                <Typography variant="h5" fontWeight="bold" mb={3}>
                    Add Task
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
                        label="Title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        fullWidth
                        required
                    />


                    <TextField
                        label="description"
                        name="description"
                        type="text"
                        value={formData.description}
                        onChange={handleChange}
                        fullWidth
                        required
                    />


                    {/* <TextField
                        label="Phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        fullWidth
                        required
                    /> */}





                    <TextField
                        select
                        label="Leads"
                        name="lead"
                        value={formData.lead}
                        onChange={handleChange}
                        fullWidth
                        disabled={leadsLoading}
                    >

                        {leads.map((user) => (
                            <MenuItem key={user._id} value={user._id}>
                                {user.name} ({user.email})
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        select
                        label="Assigned User"
                        name="assignedTo"
                        value={formData.assignedTo}
                        onChange={handleChange}
                        fullWidth
                        disabled={!formData.lead || assignedUserLoading}
                    >
                        {assignedUserData?.data && (
                            <MenuItem value={assignedUserData.data._id}>
                                {assignedUserData.data.name} (
                                {assignedUserData.data.email})
                            </MenuItem>
                        )}
                    </TextField>

                    <TextField
                        label="Due Date"
                        name="dueDate"
                        type="date"
                        value={formData.dueDate}
                        onChange={handleChange}
                        fullWidth
                        required
                        InputLabelProps={{
                            shrink: true
                        }}
                        inputProps={{
                            min: new Date().toISOString().split("T")[0]
                        }}
                    />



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

export default AddTasks;
