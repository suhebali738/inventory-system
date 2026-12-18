import {
  AppBar,
  Avatar,
  Badge,
  Box,
  IconButton,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Toolbar,
  Typography,
} from "@mui/material";

import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import { appRoles, isAppRole } from "../../auth/rbac";
import { useAppContext } from "../../context/AppContext";

const Header = () => {
  const { currentRole, setCurrentRole } = useAppContext();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "#ffffff",
        color: "text.primary",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
          }}
        >
          Dashboard
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 0.75, sm: 1.5 },
          }}
        >
          <FormControl
            size="small"
            sx={{ minWidth: { xs: 108, sm: 150 } }}
          >
            <InputLabel id="demo-role-select-label">Demo role</InputLabel>
            <Select
              labelId="demo-role-select-label"
              label="Demo role"
              value={currentRole}
              onChange={(event) => {
                if (isAppRole(event.target.value)) {
                  setCurrentRole(event.target.value);
                }
              }}
            >
              {appRoles.map((role) => (
                <MenuItem key={role} value={role}>
                  {role}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <IconButton sx={{ display: { xs: "none", sm: "inline-flex" } }}>
            <Badge badgeContent={4} color="error">
              <NotificationsNoneIcon />
            </Badge>
          </IconButton>

          <Avatar
            sx={{
              width: 36,
              height: 36,
              bgcolor: "primary.main",
            }}
          >
            {currentRole.charAt(0)}
          </Avatar>

          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <Typography
              variant="body2"
              sx={{ fontWeight: 600 }}
            >
              Demo User
            </Typography>

            <Typography
              variant="caption"
              color="text.secondary"
            >
              {currentRole}
            </Typography>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;