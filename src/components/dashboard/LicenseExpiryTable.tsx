
import {
  Box,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import { useAppContext } from "../../context/AppContext";

const getDaysLeft = (expiryDate: string) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = new Date(`${expiryDate}T00:00:00`);

  return Math.ceil(
    (expiry.getTime() - today.getTime()) /
      (1000 * 60 * 60 * 24)
  );
};

const getStatus = (daysLeft: number) => {
  if (daysLeft < 0) {
    return {
      label: "Expired",
      color: "error" as const,
    };
  }

  if (daysLeft <= 30) {
    return {
      label: "Expiring Soon",
      color: "warning" as const,
    };
  }

  return {
    label: "Active",
    color: "success" as const,
  };
};

const formatDate = (date: string) => {
  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
};

interface LicenseExpiryTableProps {
  client: string;
}

const LicenseExpiryTable = ({
  client,
}: LicenseExpiryTableProps) => {
  const { dashboardSoftware } = useAppContext();
  const licenseData = dashboardSoftware
    .filter(
      (software) =>
        software.licenseType !== "Free" &&
        Boolean(software.expiryDate) &&
        (client === "all" || software.clientName === client)
    )
    .sort(
      (a, b) =>
        new Date(a.expiryDate).getTime() -
        new Date(b.expiryDate).getTime()
    );

  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          px: 3,
          py: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            License Expiry
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Software licenses requiring attention
          </Typography>
        </Box>

        <Chip
          label={`${licenseData.length} Licenses`}
          size="small"
          variant="outlined"
        />
      </Box>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Software</strong></TableCell>
              <TableCell><strong>Client</strong></TableCell>
              <TableCell><strong>License Type</strong></TableCell>
              <TableCell><strong>Licenses</strong></TableCell>
              <TableCell><strong>Expiry Date</strong></TableCell>
              <TableCell><strong>Days Left</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {licenseData.length > 0 ? (
              licenseData.map((license) => {
                const daysLeft = getDaysLeft(
                  license.expiryDate
                );

                const status = getStatus(daysLeft);

                return (
                  <TableRow key={license.id} hover>
                    <TableCell>
                      <Typography sx={{ fontWeight: 500 }}>
                        {license.softwareName}
                      </Typography>
                    </TableCell>

                    <TableCell>{license.clientName}</TableCell>

                    <TableCell>{license.licenseType}</TableCell>

                    <TableCell>{license.quantity}</TableCell>

                    <TableCell>
                      {formatDate(license.expiryDate)}
                    </TableCell>

                    <TableCell>
                      <Typography
                        sx={{ fontWeight: 600 }}
                        color={
                          daysLeft < 0
                            ? "error.main"
                            : daysLeft <= 30
                              ? "warning.main"
                              : "success.main"
                        }
                      >
                        {daysLeft < 0
                          ? `${Math.abs(daysLeft)} days ago`
                          : `${daysLeft} days`}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={status.label}
                        color={status.color}
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No license records found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default LicenseExpiryTable;