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

const LeadDetails = () => {
    const { id } = useParams();
    const {user} = useAuth()
     const [isEditing, setIsEditing] = useState(false);
         const queryClient = useQueryClient();


    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        status: "New",
        assignedTo: "",
        company: "",
    });
    const navigate = useNavigate();
    const {
        data,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ["lead-details", id],
        queryFn: () => apiServices.getLeadData(id),
        enabled: !!id,
    });

    const lead = data?.data;

   
   

    useEffect(() => {
        if (lead) {
            setFormData({
                name: lead.name || "",
                email: lead.email || "",
                phone: lead.phone || "",
                status: lead.status || "New",
                assignedTo: lead.assignedTo?._id || "",
                company: lead.company?._id || "",
            });
        }
    }, [lead]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const updateMutation = useMutation({
        mutationFn: (updatedData) =>
            apiServices.updateLeadData({ id, updatedData }),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["lead-details", id],
            });

            queryClient.invalidateQueries({
                queryKey: ["lead-details"],
            });

            setIsEditing(false);
        },
    });


    const handleUpdate = () => {
        updateMutation.mutate(formData);
    };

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

    if (!lead) {
        return <Alert severity="warning">Lead not found</Alert>;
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
                        Lead Details
                    </Typography>
                    <div className="flex gap-2">

                    <Button
                        variant="outlined"
                        onClick={() => navigate("/leads")}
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
                                        Company updated successfully!
                                    </Alert>
                                </Snackbar>

                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {!isEditing ?
                        (
                            <>
                                <Typography>
                                    <strong>Lead Name:</strong> {lead?.name}
                                </Typography>

                                <Typography>
                                    <strong>Email:</strong> {lead?.email || "N/A"}
                                </Typography>

                                <Typography>
                                    <strong>Phone:</strong> {lead?.phone || "N/A"}
                                </Typography>

                                <Typography>
                                    <strong>Status:</strong> {lead?.status || "N/A"}
                                </Typography>

                                <Typography>
                                    <strong>Assigned To:</strong> {lead?.assignedTo?.name || "N/A"}
                                </Typography>
                                <Typography>
                                    <strong>company Name:</strong> {lead?.company?.companyName || "N/A"}
                                </Typography>

                                <Typography>
                                    <strong>Created At:</strong>{" "}
                                    {lead?.createdAt
                                        ? new Date(lead.createdAt).toLocaleDateString()
                                        : "N/A"}
                                </Typography>

                            </>
                        ) : (
                            <>

                                <TextField
                                    label="Lead Name"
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
                                            <MenuItem
                                                key={status}
                                                value={status}
                                            >
                                                {status}
                                            </MenuItem>
                                        )
                                    )}
                                </TextField>

  {
    user?.role !=="user" && (
        <>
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
                                                name: lead.name || "",
                                                email: lead.email || "",
                                                phone: lead.phone || "",
                                                status: lead.status || "New",
                                                assignedTo:
                                                    lead.assignedTo?._id || "",
                                                company: lead.company?._id || "",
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

export default LeadDetails;