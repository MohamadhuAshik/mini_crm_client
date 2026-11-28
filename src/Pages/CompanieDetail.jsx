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
    Stack,
    Snackbar
} from "@mui/material";

import apiServices from "../api/api";
import { useState } from "react";
import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";

const CompanieDetail = () => {
    const { id } = useParams();
    const queryClient = useQueryClient();
    const {user} = useAuth()

    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        companyName: "",
        industry: "",
        location: "",
        website: "",
        description: ""
    });

    const navigate = useNavigate();

    const {
        data,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ["company-details", id],
        queryFn: () => apiServices.getCompaniesData(id),
        enabled: !!id,
    });

    const company = data?.data;
    useEffect(() => {
        if (company) {
            setFormData({
                companyName: company.companyName || "",
                industry: company.industry || "",
                location: company.location || "",
                website: company.website || "",
                description: company.description || ""
            });
        }
    }, [company]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const updateMutation = useMutation({
        mutationFn: ({ id, updatedData }) =>
            apiServices.updataCompanyData({ id, updatedData }),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["company-details", id]
            });

            queryClient.invalidateQueries({
                queryKey: ["company-details"]
            });

            setIsEditing(false);
        }
    });

    const handleUpdate = () => {
        updateMutation.mutate({
            id,
            updatedData: formData
        });
    };
    const handleCancel = () => {
        setFormData({
            companyName: company.companyName || "",
            industry: company.industry || "",
            location: company.location || "",
            website: company.website || "",
            description: company.description || ""
        });

        setIsEditing(false);
        updateMutation.reset();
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

    if (!company) {
        return <Alert severity="warning">Company not found</Alert>;
    }
    const leadColumns = [
        {
            field: "name",
            headerName: "Name",
            flex: 1,
            minWidth: 150
        },
        {
            field: "email",
            headerName: "Email",
            flex: 1,
            minWidth: 180
        },
        {
            field: "phone",
            headerName: "Phone",
            flex: 1,
            minWidth: 130
        },
        {
            field: "status",
            headerName: "Status",
            flex: 1,
            minWidth: 120
        },
        {
            field: "assignedTo",
            headerName: "Assigned To",
            flex: 1,
            minWidth: 150,
            valueGetter: (value) => value?.name || "Unassigned"
        },
        {
            field: "createdAt",
            headerName: "Created Date",
            flex: 1,
            minWidth: 150,
            valueFormatter: (value) =>
                value ? new Date(value).toLocaleDateString() : ""
        }
    ];

    const leadRows = company?.leads?.map((lead) => ({
        ...lead,
        id: lead._id
    }));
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
                        Company Details
                    </Typography>

                    <div className="flex gap-2">
                        <Button
                            variant="outlined"
                            onClick={() => navigate("/companies")}
                        >
                            Back
                        </Button>
                        {
                            user?.role !== "user" && <Button
                                variant="contained"
                                onClick={() => setIsEditing(true)}
                            >
                                Edit
                            </Button>
                        }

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
                                    <strong>Company Name:</strong> {company.companyName}
                                </Typography>

                                <Typography>
                                    <strong>Industry:</strong> {company.industry || "N/A"}
                                </Typography>

                                <Typography>
                                    <strong>Location:</strong> {company.location || "N/A"}
                                </Typography>

                                <Typography>
                                    <strong>Website:</strong> {company.website || "N/A"}
                                </Typography>

                                <Typography>
                                    <strong>Description:</strong> {company.description || "N/A"}
                                </Typography>

                                <Typography>
                                    <strong>Created At:</strong>{" "}
                                    {company.createdAt
                                        ? new Date(company.createdAt).toLocaleDateString()
                                        : "N/A"}
                                </Typography>

                                <Paper elevation={3} sx={{ p: 3 }}>

                                    <Typography variant="h6" fontWeight="bold" mb={2}>
                                        Associated Leads ({company.leads.length})
                                    </Typography>

                                    <Divider sx={{ mb: 2 }} />

                                    {isError ? (
                                        <Alert severity="error">
                                            Failed to fetch associated leads
                                        </Alert>
                                    ) : (
                                        <Box sx={{ height: 400, width: "100%" }}>
                                            <DataGrid
                                                rows={leadRows}
                                                columns={leadColumns}
                                                loading={isLoading}
                                                pageSizeOptions={[5, 10]}
                                                initialState={{
                                                    pagination: {
                                                        paginationModel: {
                                                            page: 0,
                                                            pageSize: 5
                                                        }
                                                    }
                                                }}
                                                disableRowSelectionOnClick
                                            />
                                        </Box>
                                    )}

                                </Paper>
                            </>
                        ) :
                        (
                            <>

                                <TextField
                                    label="Company Name"
                                    name="companyName"
                                    value={formData.companyName}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                />

                                <TextField
                                    label="Industry"
                                    name="industry"
                                    value={formData.industry}
                                    onChange={handleChange}
                                    fullWidth
                                />

                                <TextField
                                    label="Location"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    fullWidth
                                />

                                <TextField
                                    label="Website"
                                    name="website"
                                    value={formData.website}
                                    onChange={handleChange}
                                    fullWidth
                                />

                                <TextField
                                    label="Description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    fullWidth
                                    multiline
                                    rows={4}
                                />

                                <Stack direction="row" spacing={2}>
                                    <Button
                                        variant="contained"
                                        onClick={handleUpdate}
                                        disabled={updateMutation.isPending}
                                    >
                                        {updateMutation.isPending
                                            ? "Updating..."
                                            : "Update Company"}
                                    </Button>

                                    <Button
                                        variant="outlined"
                                        color="inherit"
                                        onClick={handleCancel}
                                    >
                                        Cancel
                                    </Button>
                                </Stack>

                            </>
                        )
                    }



                </Box>
            </Paper>
        </Box>
    );
};

export default CompanieDetail;