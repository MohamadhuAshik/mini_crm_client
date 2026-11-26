
import {
    AppBar,
    Toolbar,
    Typography,
    Avatar,
    IconButton,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";

const Topbar = ({ onMenuClick }) => {
    console.log("onMenuClick", onMenuClick)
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

               

                <Avatar sx={{ ml: 2 }}>
                    A
                </Avatar>

            </Toolbar>
        </AppBar>
    );
};

export default Topbar;
