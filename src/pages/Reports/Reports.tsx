import { useMemo, useState } from "react";

import {
  Alert,
  Box,
  Button,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import * as XLSX from "xlsx";

import { useAppContext } from "../../context/AppContext";

const getTodayDate = () => {
  const today = new Date();
  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
};

const Reports = () => {
  const {
    dashboardClients,
    dashboardAssets,
    dashboardSoftware,
    dashboardTickets,
  } = useAppContext();
  const [selectedClientId, setSelectedClientId] = useState("");

  const selectedClient = useMemo(
    () =>
      dashboardClients.find(
        (client) => String(client.id) === selectedClientId
      ) ?? null,
    [dashboardClients, selectedClientId]
  );

  const companyAssets = useMemo(
    () =>
      selectedClient
        ? dashboardAssets.filter(
            (asset) => asset.clientName === selectedClient.clientName
          )
        : [],
    [dashboardAssets, selectedClient]
  );

  const companySoftware = useMemo(
    () =>
      selectedClient
        ? dashboardSoftware.filter(
            (software) => software.clientName === selectedClient.clientName
          )
        : [],
    [dashboardSoftware, selectedClient]
  );

  const companyTickets = useMemo(
    () =>
      selectedClient
        ? dashboardTickets.filter(
            (ticket) => ticket.clientName === selectedClient.clientName
          )
        : [],
    [dashboardTickets, selectedClient]
  );

  const totalLicenseSeats = companySoftware.reduce(
    (total, software) => total + software.quantity,
    0
  );

  const handleDownloadReport = () => {
    if (!selectedClient) {
      return;
    }

    const reportDate = getTodayDate();
    const workbook = XLSX.utils.book_new();

    const summarySheet = XLSX.utils.aoa_to_sheet([
      ["Company Report", selectedClient.clientName],
      ["Client Code", selectedClient.clientCode],
      ["Email", selectedClient.email || "Not provided"],
      ["Phone", selectedClient.phone || "Not provided"],
      ["Address", selectedClient.address || "Not provided"],
      ["City", selectedClient.city || "Not provided"],
      ["State", selectedClient.state || "Not provided"],
      ["GST Number", selectedClient.gstNumber || "Not provided"],
      ["Report Generated", reportDate],
      [],
      ["Report Summary", "Count"],
      ["Hardware Assets", companyAssets.length],
      ["Software Records", companySoftware.length],
      ["License Seats", totalLicenseSeats],
      ["Tickets", companyTickets.length],
    ]);
    summarySheet["!cols"] = [{ wch: 24 }, { wch: 42 }];

    const assetsSheet = XLSX.utils.aoa_to_sheet([
      [
        "Asset Tag",
        "Asset Name",
        "Type",
        "Manufacturer",
        "Serial Number",
        "Assigned To",
        "Status",
        "Purchase Date",
        "Warranty Expiry",
        "Warranty Status",
        "ADP Status",
        "ADP Expiry",
      ],
      ...companyAssets.map((asset) => [
        asset.assetTag,
        asset.assetName,
        asset.assetType,
        asset.manufacturer ?? "",
        asset.serialNumber ?? "",
        asset.assignedTo,
        asset.status,
        asset.purchaseDate,
        asset.warrantyExpiry,
        asset.warrantyStatus ?? "not_available",
        asset.adpStatus ?? "not_available",
        asset.adpExpiryDate ?? "",
      ]),
    ]);
    assetsSheet["!cols"] = [
      { wch: 16 },
      { wch: 28 },
      { wch: 16 },
      { wch: 18 },
      { wch: 22 },
      { wch: 22 },
      { wch: 16 },
      { wch: 16 },
      { wch: 18 },
      { wch: 18 },
      { wch: 16 },
      { wch: 16 },
    ];

    const softwareSheet = XLSX.utils.aoa_to_sheet([
      [
        "Software",
        "Category",
        "License Type",
        "Quantity",
        "License Key",
        "Status",
        "Purchase Date",
        "Expiry Date",
      ],
      ...companySoftware.map((software) => [
        software.softwareName,
        software.category,
        software.licenseType,
        software.quantity,
        software.licenseKey ? "Configured (hidden)" : "Not provided",
        software.status,
        software.purchaseDate,
        software.expiryDate,
      ]),
    ]);
    softwareSheet["!cols"] = [
      { wch: 30 },
      { wch: 20 },
      { wch: 18 },
      { wch: 12 },
      { wch: 24 },
      { wch: 16 },
      { wch: 16 },
      { wch: 16 },
    ];

    const ticketsSheet = XLSX.utils.aoa_to_sheet([
      [
        "Ticket ID",
        "Subject",
        "Category",
        "Priority",
        "Status",
        "Assigned To",
        "Created Date",
      ],
      ...companyTickets.map((ticket) => [
        ticket.ticketId,
        ticket.subject,
        ticket.category,
        ticket.priority,
        ticket.status,
        ticket.assignedTo,
        ticket.createdDate,
      ]),
    ]);
    ticketsSheet["!cols"] = [
      { wch: 16 },
      { wch: 34 },
      { wch: 18 },
      { wch: 14 },
      { wch: 18 },
      { wch: 22 },
      { wch: 16 },
    ];

    XLSX.utils.book_append_sheet(workbook, summarySheet, "Company Summary");
    XLSX.utils.book_append_sheet(workbook, assetsSheet, "Hardware Assets");
    XLSX.utils.book_append_sheet(workbook, softwareSheet, "Software Licenses");
    XLSX.utils.book_append_sheet(workbook, ticketsSheet, "Tickets");

    const companySlug =
      selectedClient.clientName
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-zA-Z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .toLowerCase() || `company-${selectedClient.id}`;

    XLSX.writeFile(
      workbook,
      `${companySlug}-report-${reportDate}.xlsx`
    );
  };

  const summaryCards = [
    { label: "Hardware Assets", value: companyAssets.length },
    { label: "Software Records", value: companySoftware.length },
    { label: "License Seats", value: totalLicenseSeats },
    { label: "Tickets", value: companyTickets.length },
  ];

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Company Reports
          </Typography>
          <Typography color="text.secondary">
            Review and download a company-specific inventory report.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<FileDownloadOutlinedIcon />}
          onClick={handleDownloadReport}
          disabled={!selectedClient}
          sx={{ whiteSpace: "nowrap" }}
        >
          Download Excel
        </Button>
      </Box>

      <Paper elevation={1} sx={{ p: { xs: 2, sm: 3 }, mb: 3, borderRadius: 2 }}>
        <Typography
          variant="h6"
          sx={{ mb: 1, fontWeight: 600 }}
        >
          Select a company
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          The workbook contains a company summary plus separate sheets for
          hardware, software licenses, and tickets.
        </Typography>
        <TextField
          select
          label="Company"
          value={selectedClientId}
          onChange={(event) => setSelectedClientId(event.target.value)}
          fullWidth
          sx={{ maxWidth: { sm: 520 } }}
        >
          {dashboardClients.map((client) => (
            <MenuItem key={client.id} value={String(client.id)}>
              {client.clientName}
            </MenuItem>
          ))}
        </TextField>
      </Paper>

      {!selectedClient ? (
        <Alert severity="info">
          Select a company to preview its report and enable the Excel download.
        </Alert>
      ) : (
        <Box>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              mb: 3,
              borderRadius: 2,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography
              variant="h6"
              sx={{ mb: 2, fontWeight: 600 }}
            >
              {selectedClient.clientName}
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
              }}
            >
              {summaryCards.map((card) => (
                <Paper
                  key={card.label}
                  variant="outlined"
                  sx={{ p: 2, borderRadius: 2 }}
                >
                  <Typography variant="body2" color="text.secondary">
                    {card.label}
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {card.value}
                  </Typography>
                </Paper>
              ))}
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Client Code: {selectedClient.clientCode}
              {selectedClient.city ? ` | ${selectedClient.city}` : ""}
              {selectedClient.state ? `, ${selectedClient.state}` : ""}
            </Typography>
          </Paper>

          <Alert severity="info">
            License keys are not included in downloaded reports. The workbook
            only indicates whether a key is configured.
          </Alert>
        </Box>
      )}
    </Box>
  );
};

export default Reports;
