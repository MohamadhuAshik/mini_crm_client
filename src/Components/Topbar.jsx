
import {
    AppBar,
    Toolbar,
    Typography,
    Avatar,
    IconButton,
    Menu,
    MenuItem,
    Divider
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Topbar = ({ onMenuClick }) => {
    const navigate = useNavigate()
    const { user, logout } = useAuth()
    console.log("user", user)
    const [openDropdown, setOpenDropdown] = useState(null);
    const handleProfileClick = (event) => {
        setOpenDropdown(event.currentTarget);
    };

    const handleClose = () => {
        setOpenDropdown(null);
    };

    const handleMyProfile = () => {
        handleClose();
        navigate("/profile");
    };


    const handleLogout = () => {
        handleClose();
        logout();
    };
    return (
        <AppBar
            position="static"
            color="default"
            elevation={1}
            sx={{
                zIndex: (theme) => theme.zIndex.drawer + 1
            }}
        >
            <Toolbar>
                <IconButton
                    color="inherit"
                    edge="start"
                    onClick={onMenuClick}
                    sx={{ mr: 2 }}
                >
                    <MenuIcon />
                </IconButton>
                <Typography
                    variant="h6"
                    sx={{ flexGrow: 1 }}
                >
                    Mini CRM
                </Typography>



                <Avatar
                    onClick={handleProfileClick}
                    sx={{ ml: 2, cursor: "pointer" }}
                    src={user?.profileImage || ""}
                >
                    {!user?.profileImage &&
                        (user?.name?.charAt(0).toUpperCase() || "U")
                    }
                </Avatar>
                <Menu
                    anchorEl={openDropdown}
                    open={Boolean(openDropdown)}
                    onClose={handleClose}
                    anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "right"
                    }}
                    sx={{ width: "100%" }}
                    transformOrigin={{
                        vertical: "top",
                        horizontal: "right"
                    }}
                >

                    <MenuItem onClick={handleMyProfile}>
                        My Profile
                    </MenuItem>

                    <Divider />

                    <MenuItem
                        onClick={handleLogout}
                        sx={{ color: "error.main" }}
                    >
                        Logout
                    </MenuItem>

                </Menu>

            </Toolbar>
        </AppBar>
    );
};

export default Topbar;
