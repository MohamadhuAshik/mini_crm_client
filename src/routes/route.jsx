import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import BusinessIcon from "@mui/icons-material/Business";
import TaskIcon from "@mui/icons-material/Task";

export const adminMenu = [
    { title: "Dashboard", icon: <DashboardIcon />, route: "/dashboard" },
    { title: "Leads", icon: <PeopleIcon />, route: "/leads" },
    { title: "Companies", icon: <BusinessIcon />, route: "/companies" },
    { title: "Tasks", icon: <TaskIcon />, route: "/tasks" },
    { title: "Add User", icon: <PeopleIcon />, route: "/adminmanagement" },
   
];

export const userMenu = [
    { title: "Dashboard", icon: <DashboardIcon />, route: "/dashboard" },
    { title: "Leads", icon: <PeopleIcon />, route: "/leads" },
    { title: "Companies", icon: <BusinessIcon />, route: "/companies" },
    { title: "Tasks", icon: <TaskIcon />, route: "/tasks" }
];