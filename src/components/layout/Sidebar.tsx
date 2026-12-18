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
import type { ReactNode } from "react";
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
import { useAppContext } from "../../context/AppContext";
import type { Permission } from "../../auth/rbac";

const drawerWidth = 250;

const menuItems: {
  title: string;
  icon: ReactNode;
  path: string;
  permission: Permission;
}[] = [
  {
    title: "Dashboard",
    icon: <DashboardIcon />,
    path: "/",
    permission: "dashboard:view",
  },
  {
    title: "Clients",
    icon: <BusinessIcon />,
    path: "/clients",
    permission: "clients:view",
  },
  {
    title: "Employees",
    icon: <PeopleIcon />,
    path: "/employees",
    permission: "employees:view",
  },
  {
    title: "Assets",
    icon: <DevicesIcon />,
    path: "/assets",
    permission: "assets:view",
  },
  {
    title: "Hardware",
    icon: <InventoryIcon />,
    path: "/hardware",
    permission: "hardware:view",
  },
  {
    title: "Software",
    icon: <AppsIcon />,
    path: "/software",
    permission: "software:view",
  },
  {
    title: "Licenses",
    icon: <KeyIcon />,
    path: "/licenses",
    permission: "licenses:view",
  },
  {
    title: "Tickets",
    icon: <ConfirmationNumberIcon />,
    path: "/tickets",
    permission: "tickets:view",
  },
  {
    title: "Reports",
    icon: <AssessmentIcon />,
    path: "/reports",
    permission: "reports:view",
  },
  {
    title: "Settings",
    icon: <SettingsIcon />,
    path: "/settings",
    permission: "settings:view",
  },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { can } = useAppContext();
  const visibleMenuItems = menuItems.filter((item) =>
    can(item.permission)
  );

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
        {visibleMenuItems.map((item) => (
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