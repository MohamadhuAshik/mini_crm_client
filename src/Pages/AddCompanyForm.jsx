
import { useState } from "react";
import {
    Box,
    TextField,
    Typography,
    Button,
    Paper,
    Grid,
    Alert,
    CircularProgress
} from "@mui/material";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import apiServices from "../api/api";

const AddCompanyForm = () => {

    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [formData, setFormData] = useState({
        companyName: "",
        industry: "",
        location: "",
        website: "",
        description: ""
    });

    const [error, setError] = useState("");

    const { mutate, isPending } = useMutation({
        mutationFn: apiServices.createCompanyData,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["companies"]
            });

            navigate("/companies");
        },

        onError: (err) => {
            setError(
                err.response?.data?.message ||
                "Something went wrong"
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
        setError("");

        const {
            companyName,
            industry,
            location,
            website
        } = formData;

        if (!companyName.trim() ||
            !industry.trim() ||
            !location.trim() ||
            !website.trim()) {

            setError("Please fill all required fields");
            return;
        }

        mutate(formData);
    };

    return (
        <Box sx={{ maxWidth: 800, mx: "auto" ,mt:10 }}>

            <Typography variant="h5" fontWeight={600} mb={3}>
                Add New Company
            </Typography>

            <Paper elevation={2} sx={{ p: 4 }}>

                {error && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                        {error}
                    </Alert>
                )}

                <Box component="form" onSubmit={handleSubmit}>

                    <Grid container spacing={3}>

                       
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                required
                                label="Company Name"
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleChange}
                                placeholder="Enter company name"
                            />
                        </Grid>

                        
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                required
                                label="Industry"
                                name="industry"
                                value={formData.industry}
                                onChange={handleChange}
                                placeholder="e.g. IT Services"
                            />
                        </Grid>

                        
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                required
                                label="Location"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Enter location"
                            />
                        </Grid>

                       
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                required
                                label="Website"
                                name="website"
                                value={formData.website}
                                onChange={handleChange}
                                placeholder="https://example.com"
                            />
                        </Grid>

                      
                        <Grid size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                multiline
                                rows={4}
                                label="Description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Enter company description"
                            />
                        </Grid>

                       
                        <Grid size={{ xs: 12 }}>
                            <Box display="flex" justifyContent="flex-end" gap={2}>

                                <Button
                                    variant="outlined"
                                    color="inherit"
                                    onClick={() => navigate("/companies")}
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
                                        <>
                                            <CircularProgress
                                                size={18}
                                                color="inherit"
                                                sx={{ mr: 1 }}
                                            />
                                            Creating...
                                        </>
                                    ) : (
                                        "Create Company"
                                    )}
                                </Button>

                            </Box>
                        </Grid>

                    </Grid>

                </Box>

            </Paper>

        </Box>
    );
};

export default AddCompanyForm;
