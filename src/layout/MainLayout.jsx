
import { useState } from "react";

import {
  Box,
  useMediaQuery,
  useTheme
} from "@mui/material";
import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  console.log("MainLayout sidebarOpen:", sidebarOpen);
  const theme = useTheme();
  const isMobile = useMediaQuery(
    theme.breakpoints.down("md")
  );

  const handleSidebarToggle = () => {
    setSidebarOpen((prev) => !prev);
  };
  return (
    <Box sx={{ minHeight: "100vh" }}>
      <Topbar onMenuClick={handleSidebarToggle} />
    
      <Box sx={{ display: "flex" }}>

        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          isMobile={isMobile}
        />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            minWidth: 0,
            p: 3
          }}
        >
          <Outlet />
        </Box>

      </Box>

    </Box>
  );
};

export default MainLayout;
