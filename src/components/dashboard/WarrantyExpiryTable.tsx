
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

import type { DashboardAsset } from "../../data/dashboardData";

interface WarrantyExpiryTableProps {
  assets: DashboardAsset[];
}

const getDaysLeft = (expiryDate: string) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = new Date(`${expiryDate}T00:00:00`);

  return Math.ceil(
    (expiry.getTime() - today.getTime()) /
      (1000 * 60 * 60 * 24)
  );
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

const WarrantyExpiryTable = ({
  assets,
}: WarrantyExpiryTableProps) => {
  const warrantyAssets = [...assets]
  .filter((asset) => {
    const expiryDate = asset.warrantyExpiry;

    return (
      Boolean(expiryDate) &&
      !Number.isNaN(
        new Date(`${expiryDate}T00:00:00`).getTime()
      )
    );
  })
  .sort(
    (a, b) =>
      new Date(`${a.warrantyExpiry}T00:00:00`).getTime() -
      new Date(`${b.warrantyExpiry}T00:00:00`).getTime()
  )
  .slice(0, 5);

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 3,
        border: "1px solid #E5E7EB",
        height: "100%",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}  
      >
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Warranty Expiry
        </Typography>

        <Chip
          label={`${warrantyAssets.length} Assets`}
          size="small"
          color="warning"
          variant="outlined"
        />
      </Box>

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>
                Asset Name
              </TableCell>

              <TableCell sx={{ fontWeight: 700 }}>
                Client
              </TableCell>

              <TableCell sx={{ fontWeight: 700 }}>
                Assigned To
              </TableCell>

              <TableCell sx={{ fontWeight: 700 }}>
                Warranty Expiry
              </TableCell>

              <TableCell sx={{ fontWeight: 700 }}>
                Days Left
              </TableCell>

              <TableCell sx={{ fontWeight: 700 }}>
                Status
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {warrantyAssets.length > 0 ? (
              warrantyAssets.map((asset) => {
                const daysLeft = getDaysLeft(
                  asset.warrantyExpiry
                );

                const status = getStatus(daysLeft);

                return (
                  <TableRow key={asset.id}>
                    <TableCell>{asset.assetName}</TableCell>
                    <TableCell>{asset.clientName}</TableCell>
                    <TableCell>{asset.assignedTo}</TableCell>
                    <TableCell>
                      {formatDate(asset.warrantyExpiry)}
                    </TableCell>
                    <TableCell>
                      {daysLeft < 0
                        ? `${Math.abs(daysLeft)} days ago`
                        : `${daysLeft} days`}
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
                <TableCell colSpan={6} align="center">
                  No warranty records found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default WarrantyExpiryTable;