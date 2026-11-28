
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import BusinessIcon from "@mui/icons-material/Business";
import TaskIcon from "@mui/icons-material/Task";
import { Route, useNavigate } from "react-router-dom";

import { adminMenu, userMenu } from "../routes/route";
import { useAuth } from "../context/AuthContext";

const Sidebar = ({ open, onClose, isMobile }) => {
   console.log("Sidebar component rendered");

  const navigate = useNavigate()
  const { user, logout } = useAuth();
  console.log("user",user)

  const menuItems =
    user?.role === "admin" ? adminMenu : userMenu;



  const sidebarWidth = open ? 220 : 70;
  return (
    <Drawer
      variant={isMobile ? "temporary" : "permanent"}
      open={isMobile ? open : true}
      onClose={onClose}
      sx={{
        width: isMobile ? 0 : sidebarWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: isMobile ? 240 : sidebarWidth,
          boxSizing: "border-box",
          position: isMobile ? "fixed" : "relative",
          height: "100%",
          overflowX: "hidden",
          transition: "width 0.3s ease",
          borderRight: "1px solid #e0e0e0"
        }
      }}
    >
   

      <List sx={{ pt: 2 }}>
        {menuItems.map((item) => (
          <ListItem key={item.title} disablePadding>

            <ListItemButton
              onClick={() => navigate(item?.route)}
              sx={{
                minHeight: 50,
                px: 2,
                justifyContent: open
                  ? "initial"
                  : "center"
              }}
            >

              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: open ? 2 : 0,
                  justifyContent: "center"
                }}
              >
                {item.icon}
              </ListItemIcon>

              {open && (
                <ListItemText
                  primary={item.title}
                  sx={{
                    whiteSpace: "nowrap",
                    opacity: open ? 1 : 0
                  }}
                />
              )}

            </ListItemButton>
          </ListItem>
        ))}
      </List>
      
 
    </Drawer>
  );
};

export default Sidebar;