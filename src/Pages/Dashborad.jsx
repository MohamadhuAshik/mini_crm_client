
import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  CircularProgress,
  Alert
} from "@mui/material";

import {
  PeopleAlt,
  Star,
  Today,
  TaskAlt
} from "@mui/icons-material";

import { useQuery } from "@tanstack/react-query";
import apiServices from "../api/api"; // Adjust the import path

const Dashboard = () => {

  const {
    data,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: apiServices.getDashboardStats
  });

  const dashboardData = data?.data;

  const dashboardCards = [
    {
      title: "Total Leads",
      value: dashboardData?.totalLeads ?? 0,
      icon: <PeopleAlt fontSize="large" />,
      color: "#1976d2"
    },
    {
      title: "Qualified Leads",
      value: dashboardData?.qualifiedLeads ?? 0,
      icon: <Star fontSize="large" />,
      color: "#2e7d32"
    },
    {
      title: "Tasks Due Today",
      value: dashboardData?.tasksDueToday ?? 0,
      icon: <Today fontSize="large" />,
      color: "#ed6c02"
    },
    {
      title: "Completed Tasks",
      value: dashboardData?.completedTasks ?? 0,
      icon: <TaskAlt fontSize="large" />,
      color: "#9c27b0"
    }
  ];

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="60vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert severity="error">
        {error?.response?.data?.message || "Failed to load dashboard data"}
      </Alert>
    );
  }

  return (
    <Box sx={{ p: 3 }}>

     
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">
          Dashboard
        </Typography>

        <Typography color="text.secondary">
          Welcome to your Mini CRM dashboard
        </Typography>
      </Box>

    
      <Grid container spacing={2}>
        {dashboardCards.map((card, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              elevation={2}
              sx={{
                height: "100%",
                minWidth: 292,
                borderRadius: 3
              }}
            >
              <CardContent>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Box>
                    <Typography
                      color="text.secondary"
                      variant="body2"
                    >
                      {card.title}
                    </Typography>

                    <Typography
                      variant="h4"
                      fontWeight="bold"
                      sx={{ mt: 1 }}
                    >
                      {card.value}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      color: card.color,
                      backgroundColor: `${card.color}15`,
                      borderRadius: 2,
                      p: 1.5,
                      display: "flex"
                    }}
                  >
                    {card.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

    </Box>
  );
};

export default Dashboard;
