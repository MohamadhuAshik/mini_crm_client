import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { DataGrid } from "@mui/x-data-grid";
import {
    Box,
    Paper,
    Typography,
    Button,
    CircularProgress,
    Alert,
    Divider,
    TextField,
    MenuItem,
    Snackbar,
    Stack
} from "@mui/material";

import apiServices from "../api/api";
import { useEffect } from "react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const TaskDetails = () => {
    const { id } = useParams();
    const { user } = useAuth()
    const [isEditing, setIsEditing] = useState(false);
    const queryClient = useQueryClient();


    const [formData, setFormData] = useState({
        title: "",
        description: "",
        lead: "",
        assignedTo: "",
        dueDate: ""
    });
    const navigate = useNavigate();
    const {
        data,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ["task-details", id],
        queryFn: () => apiServices.getTaskData(id),
        enabled: !!id,
    });

    const task = data?.data;




    useEffect(() => {
        if (task) {
            setFormData({
                title: task.title || "",
                description: task.description || "",
                lead: task.lead._id || "",
                status: task.status || "Pending",
                assignedTo: task.assignedTo?._id || "",
                dueDate: task.dueDate
                    ? new Date(task.dueDate).toISOString().split("T")[0]
                    : ""
            });
        }

    }, [task]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const updateMutation = useMutation({
        mutationFn: (updatedData) =>
            apiServices.updateTaskData({ id, updatedData }),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["task-details", id],
            });

            queryClient.invalidateQueries({
                queryKey: ["task-details"],
            });

            setIsEditing(false);
        },
        onError: (error) => {
            console.log("Update Task Error:", error);
        }
    });


    const handleUpdate = () => {
        let updatedData = {};

        if (user?.role === "admin") {
            updatedData = {
                title: formData.title,
                description: formData.description,
                dueDate: formData.dueDate
            };
        } else if (user?.role === "user") {
            updatedData = {
                status: formData.status
            };
        } else {
            return;
        }

        updateMutation.mutate(updatedData);
    };





    if (isLoading) {
        return <CircularProgress />;
    }

    if (isError) {
        return (
            <Alert severity="error">
                {error?.response?.data?.message || "Failed to fetch company details"}
            </Alert>
        );
    }

    if (!data) {
        return <Alert severity="warning">Task not found</Alert>;
    }

    return (
        <Box sx={{ p: 3 }}>
            <Paper elevation={3} sx={{ p: 3 }}>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 2,
                    }}
                >
                    <Typography variant="h5" fontWeight="bold">
                        Task Details
                    </Typography>
                    <div className="flex gap-2">

                        <Button
                            variant="outlined"
                            onClick={() => navigate("/tasks")}
                        >
                            Back
                        </Button>
                        <Button
                            variant="contained"
                            onClick={() => setIsEditing(true)}
                        >
                            Edit
                        </Button>
                    </div>

                </Box>

                <Divider sx={{ mb: 3 }} />
                <Snackbar
                    open={updateMutation.isError}
                    autoHideDuration={4000}
                    onClose={() => updateMutation.reset()}
                    anchorOrigin={{
                        vertical: "top",
                        horizontal: "right"
                    }}
                >
                    <Alert
                        severity="error"
                        variant="filled"
                        onClose={() => updateMutation.reset()}
                    >
                        {updateMutation.error?.response?.data?.message ||
                            "Failed to update company!"}
                    </Alert>
                </Snackbar>


                <Snackbar
                    open={updateMutation.isSuccess}
                    autoHideDuration={3000}
                    onClose={() => updateMutation.reset()}
                    anchorOrigin={{
                        vertical: "top",
                        horizontal: "right"
                    }}
                >
                    <Alert
                        severity="success"
                        variant="filled"
                        onClose={() => updateMutation.reset()}
                    >
                        Task updated successfully!
                    </Alert>
                </Snackbar>

                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {!isEditing ?
                        (
                            <>
                                <Typography>
                                    <strong>Title:</strong> {task?.title}
                                </Typography>

                                <Typography>
                                    <strong>Description:</strong> {task?.description || "N/A"}
                                </Typography>

                                <Typography>
                                    <strong>Status:</strong> {task?.status || "N/A"}
                                </Typography>



                                <Typography>
                                    <strong>Assigned To:</strong> {task?.assignedTo?.name || "N/A"}
                                </Typography>


                                <Typography>
                                    <strong>Due Date:</strong>{" "}
                                    {task?.dueDate
                                        ? new Date(task.dueDate).toLocaleDateString()
                                        : "N/A"}
                                </Typography>

                            </>
                        ) : (
                            <>

                                {user?.role === "admin" ? (
                                    <>
                                        <TextField
                                            label="Title"
                                            name="title"
                                            value={formData.title}
                                            onChange={handleChange}
                                            fullWidth
                                            required

                                        />

                                        <TextField
                                            label="Description"
                                            name="description"
                                            type="text"
                                            value={formData.description}
                                            onChange={handleChange}
                                            fullWidth
                                            required

                                        />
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
                                    </>
                                ) : (
                                    <>
                                        <TextField
                                            select
                                            label="Status"
                                            name="status"
                                            value={formData.status}
                                            onChange={handleChange}
                                            fullWidth
                                        >

                                            {["Pending", "In Progress", "Completed", "Lost"].map(
                                                (status) => (
                                                    <MenuItem
                                                        key={status}
                                                        value={status}
                                                    >
                                                        {status}
                                                    </MenuItem>
                                                )
                                            )}
                                        </TextField>
                                    </>
                                )
                                }




                                <Stack direction="row" spacing={2}>
                                    <Button
                                        variant="contained"
                                        onClick={handleUpdate}
                                        disabled={updateMutation.isPending}
                                    >
                                        {updateMutation.isPending
                                            ? "Updating..."
                                            : "Update Lead"}
                                    </Button>

                                    <Button
                                        variant="outlined"
                                        color="inherit"
                                        onClick={() => {
                                            setFormData({
                                                title: task.title || "",
                                                description: task.description || "",
                                                lead: task.lead?._id || "",
                                                status: task.status || "Pending",
                                                assignedTo: task.assignedTo?._id || "",
                                                dueDate: task.dueDate
                                                    ? new Date(task.dueDate).toISOString().split("T")[0]
                                                    : ""
                                            });

                                            setIsEditing(false);
                                            updateMutation.reset();
                                        }}
                                    >
                                        Cancel
                                    </Button>
                                </Stack>
                            </>
                        )}
                </Box>
            </Paper>
        </Box>
    );
};

export default TaskDetails;