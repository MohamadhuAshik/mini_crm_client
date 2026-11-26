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

const Sidebar = () => {
  const menuItems = [
    { title: "Dashboard", icon: <DashboardIcon /> },
    { title: "Leads", icon: <PeopleIcon /> },
    { title: "Companies", icon: <BusinessIcon /> },
    { title: "Tasks", icon: <TaskIcon /> }
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        "& .MuiDrawer-paper": {
          width: 240,
          boxSizing: "border-box"
        }
      }}
    >
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.title} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {item.icon}
              </ListItemIcon>

              <ListItemText primary={item.title} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;