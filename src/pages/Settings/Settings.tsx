import {
  Box,
  Chip,
  FormControl,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import SecurityIcon from "@mui/icons-material/Security";

import {
  appRoles,
  hasPermissionForRole,
  isAppRole,
  permissionMatrix,
  roleDescriptions,
} from "../../auth/rbac";
import { useAppContext } from "../../context/AppContext";

const Settings = () => {
  const { currentRole, setCurrentRole } = useAppContext();

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Settings
        </Typography>
        <Typography color="text.secondary">
          Review role-based access and configure the active demo role.
        </Typography>
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 3 },
          mb: 3,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
            <SecurityIcon color="primary" />
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Active access role
              </Typography>
              <Typography variant="body2" color="text.secondary">
                The role controls which pages and actions are available in this
                browser.
              </Typography>
            </Box>
          </Box>
          <FormControl size="small" sx={{ minWidth: { xs: "100%", sm: 220 } }}>
            <Select
              value={currentRole}
              onChange={(event) => {
                const nextRole = event.target.value;
                if (isAppRole(nextRole)) {
                  setCurrentRole(nextRole);
                }
              }}
              inputProps={{ "aria-label": "Active demo role" }}
            >
              {appRoles.map((role) => (
                <MenuItem key={role} value={role}>
                  {role}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Paper>

      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 3 },
          mb: 3,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
          backgroundColor: "action.hover",
        }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
          Demo RBAC limitation
        </Typography>
        <Typography variant="body2" color="text.secondary">
          These role checks run in the frontend and are intended for a
          prototype. They do not secure APIs or data. Enforce the same
          permissions on a backend before using this for real access control.
        </Typography>
      </Paper>

      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        Role definitions
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
          gap: 2,
          mb: 3,
        }}
      >
        {appRoles.map((role) => (
          <Paper
            key={role}
            elevation={0}
            sx={{
              p: 2,
              border: "1px solid",
              borderColor: role === currentRole ? "primary.main" : "divider",
              borderRadius: 2,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
                mb: 1,
              }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                {role}
              </Typography>
              {role === currentRole && (
                <Chip label="Active" size="small" color="primary" />
              )}
            </Box>
            <Typography variant="body2" color="text.secondary">
              {roleDescriptions[role]}
            </Typography>
          </Paper>
        ))}
      </Box>

      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        Permission matrix
      </Typography>

      <Paper
        elevation={0}
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <TableContainer>
          <Table sx={{ minWidth: 680 }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: "action.hover" }}>
                <TableCell><strong>Permission</strong></TableCell>
                {appRoles.map((role) => (
                  <TableCell key={role} align="center">
                    <strong>{role}</strong>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {permissionMatrix.map(({ label, permission }) => (
                <TableRow key={permission} hover>
                  <TableCell>{label}</TableCell>
                  {appRoles.map((role) => {
                    const granted = hasPermissionForRole(role, permission);
                    return (
                      <TableCell
                        key={role}
                        align="center"
                        aria-label={`${role}: ${
                          granted ? "granted" : "not granted"
                        }`}
                      >
                        <Chip
                          label={granted ? "Granted" : "Not granted"}
                          size="small"
                          color={granted ? "success" : "default"}
                          variant={granted ? "filled" : "outlined"}
                        />
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default Settings;
