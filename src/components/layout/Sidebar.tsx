import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from "@mui/material";

import { useNavigate, useLocation } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/Dashboard";
import BusinessIcon from "@mui/icons-material/Business";
import DevicesIcon from "@mui/icons-material/Devices";
import InventoryIcon from "@mui/icons-material/Inventory";
import AppsIcon from "@mui/icons-material/Apps";
import KeyIcon from "@mui/icons-material/Key";
import PeopleIcon from "@mui/icons-material/People";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SettingsIcon from "@mui/icons-material/Settings";

const drawerWidth = 250;

const menuItems = [
  {
    title: "Dashboard",
    icon: <DashboardIcon />,
    path: "/",
  },
  {
    title: "Clients",
    icon: <BusinessIcon />,
    path: "/clients",
  },
  {
    title: "Employees",
    icon: <PeopleIcon />,
    path: "/employees",
  },
  {
    title: "Assets",
    icon: <DevicesIcon />,
    path: "/assets",
  },
  {
    title: "Hardware",
    icon: <InventoryIcon />,
    path: "/hardware",
  },
  {
    title: "Software",
    icon: <AppsIcon />,
    path: "/software",
  },
  {
    title: "Licenses",
    icon: <KeyIcon />,
    path: "/licenses",
  },
  {
    title: "Tickets",
    icon: <ConfirmationNumberIcon />,
    path: "/tickets",
  },
  {
    title: "Reports",
    icon: <AssessmentIcon />,
    path: "/reports",
  },
  {
    title: "Settings",
    icon: <SettingsIcon />,
    path: "/settings",
  },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          borderRight: "1px solid #e5e7eb",
        },
      }}
    >
      <Box sx={{ p: 2.5 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: "primary.main",
          }}
        >
          IT Inventory
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          Management System
        </Typography>
      </Box>

      <Divider />

      <List sx={{ px: 1.5, py: 2 }}>
        {menuItems.map((item) => (
          <ListItemButton
          key={item.title}
          selected={location.pathname === item.path}
          onClick={() => navigate(item.path)}
          sx={{
            borderRadius: 2,
            mb: 0.5,

            "&:hover": {
              backgroundColor: "rgba(37, 99, 235, 0.08)",
            },

            "&.Mui-selected": {
              backgroundColor: "rgba(37, 99, 235, 0.12)",
              color: "primary.main",
            },

            "&.Mui-selected .MuiListItemIcon-root": {
              color: "primary.main",
            },
          }}
        >
            <ListItemIcon
              sx={{
                minWidth: 42,
                color: "text.secondary",
              }}
            >
              {item.icon}
            </ListItemIcon>

            <ListItemText
              primary={item.title}
              slotProps={{
                primary: {
                  sx: {
                    fontSize: 14,
                    fontWeight: 500,
                  },
                },
              }}
            />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;