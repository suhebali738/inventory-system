import {
  Alert,
  Box,
  Grid,
  Snackbar,
  Typography,
} from "@mui/material";

import BusinessIcon from "@mui/icons-material/Business";
import DevicesIcon from "@mui/icons-material/Devices";
import AppsIcon from "@mui/icons-material/Apps";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import { useState } from "react";

import {
  dashboardAssets,
  dashboardSoftware,
  dashboardClients,
} from "../../data/dashboardData";

import type {
  DashboardAsset,
  DashboardSoftware,
  DashboardClient,
} from "../../data/dashboardData";

import AddClientDialog from "../../components/clients/AddClientDialog";
import AddSoftwareDialog from "../../components/software/AddSoftwareDialog";
import AddTicketDialog from "../../components/tickets/AddTicketDialog";
import AddAssetDialog from "../../components/assets/AddAssetDialog";
import StatCard from "../../components/dashboard/StatCard";
import AssetDistributionChart from "../../components/dashboard/AssetDistributionChart";
import TicketStatusChart from "../../components/dashboard/TicketStatusChart";
import WarrantyExpiryTable from "../../components/dashboard/WarrantyExpiryTable";
import RecentAssetsTable from "../../components/dashboard/RecentAssetsTable";
import QuickActions from "../../components/dashboard/QuickActions";
import LicenseExpiryTable from "../../components/dashboard/LicenseExpiryTable";
import DashboardFilters from "../../components/dashboard/DashboardFilters";
import type { DashboardFilterValues } from "../../components/dashboard/DashboardFilters";
import {
  useAppContext,
  type DashboardTicket,
} from "../../context/AppContext";

const Dashboard = () => {

  const {
    dashboardTickets,
    addTicket,
    nextTicketId,
  } = useAppContext();

  const [assets, setAssets] =
    useState<DashboardAsset[]>(dashboardAssets);
  const [clients, setClients] =
    useState<DashboardClient[]>(dashboardClients);
  const [software, setSoftware] =
    useState<DashboardSoftware[]>(dashboardSoftware);

  const [isAddSoftwareOpen, setIsAddSoftwareOpen] =
    useState(false);

  const [isAddClientOpen, setIsAddClientOpen] =
    useState(false);

  const [isAddAssetOpen, setIsAddAssetOpen] =
    useState(false);
    
  const [isAddTicketOpen, setIsAddTicketOpen] =
    useState(false);  
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const [filters, setFilters] =
    useState<DashboardFilterValues>({
      client: "all",
      assetType: "all",
      status: "all",
      dateRange: "all",
    });
    const softwareCount = software.length;
    
    

      const openTicketCount = dashboardTickets.filter(
        (ticket) => ticket.status === "Open"
      ).length;

      const urgentTicketCount = dashboardTickets.filter(
        (ticket) =>
          ticket.status === "Open" &&
          (ticket.priority === "High" ||
            ticket.priority === "Critical")
      ).length;


      const handleAddTicket = (
        newTicket: Omit<DashboardTicket, "id">
      ) => {
        addTicket(newTicket);

        setSuccessMessage(
          `${newTicket.ticketId} created successfully!`
        );

        setIsSuccessOpen(true);
      };


    const filteredAssets = assets.filter((asset) => {
    // Client Filter
     const matchesClient =
       filters.client === "all" ||
       asset.client === filters.client;

    // Asset Type Filter
     const matchesAssetType =
       filters.assetType === "all" ||
       asset.assetType === filters.assetType;

    // Status Filter
     const matchesStatus =
       filters.status === "all" ||
       asset.status === filters.status;

    // Date Range Filter
     const matchesDateRange = (() => {
       if (filters.dateRange === "all") return true;

       const days = Number(filters.dateRange);
       const purchaseDate = new Date(asset.purchaseDate);

       const today = new Date();
       today.setHours(23, 59, 59, 999);

       const startDate = new Date();
       startDate.setHours(0, 0, 0, 0);
       startDate.setDate(startDate.getDate() - days);

       return purchaseDate >= startDate && purchaseDate <= today;
    })();

     return (
       matchesClient &&
       matchesAssetType &&
       matchesStatus &&
       matchesDateRange
     );
   });
     const handleAddAsset = (
        newAsset: Omit<DashboardAsset, "id">
      ) => {
        setAssets((prevAssets) => {
          const nextId =
            Math.max(0, ...prevAssets.map((asset) => asset.id)) + 1;

          return [
            ...prevAssets,
            {
              ...newAsset,
              id: nextId,
            },
          ];
        });

        setIsAddAssetOpen(false);
        setSuccessMessage(`${newAsset.assetName} added successfully!`);
        setIsSuccessOpen(true);
      };
      const handleAddClient = (
        newClient: Omit<DashboardClient, "id">
      ) => {
        setClients((prevClients) => {
          const nextId =
            Math.max(0, ...prevClients.map((client) => client.id)) + 1;

          return [
            ...prevClients,
            {
              ...newClient,
              id: nextId,
            },
          ];
        });

        setIsAddClientOpen(false);

        setSuccessMessage(
          `${newClient.clientName} added successfully!`
        );

        setIsSuccessOpen(true);
      };

      const handleAddSoftware = (
        newSoftware: Omit<DashboardSoftware, "id">
      ) => {
        setSoftware((prevSoftware) => {
          const nextId =
            Math.max(0, ...prevSoftware.map((item) => item.id)) + 1;

          return [
            ...prevSoftware,
            {
              ...newSoftware,
              id: nextId,
            },
          ];
        });

        setIsAddSoftwareOpen(false);

        setSuccessMessage(
          `${newSoftware.softwareName} added successfully!`
        );

        setIsSuccessOpen(true);
      };

  return (
    <>
      <Box>
        {/* Dashboard Heading */}

        <Box sx={{ mb: 3 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mb: 0.5,
            }}
          >
            Good Morning, Admin 👋
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
          >
            Here's what's happening with your IT inventory.
          </Typography>
        </Box>

        {/* Dashboard Filters */}

        <DashboardFilters
          filters={filters}
          onChange={setFilters}
        />

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2 }}
         >
          Showing {filteredAssets.length} of {assets.length} assets
        </Typography>

        {/* Statistics */}

        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              title="Total Clients"
              value={clients.length.toString()}
              icon={<BusinessIcon />}
              trend="+8.2%"
              subtitle="from last month"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              title="Total IT Assets"
              value={assets.length.toString()}
              icon={<DevicesIcon />}
              trend="+12.4%"
              subtitle="from last month"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              title="Software"
              value={softwareCount.toString()}
              icon={<AppsIcon />}
              trend="+5.3%"
              subtitle="from last month"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              title="Open Tickets"
              value={openTicketCount.toString()}
              icon={<ConfirmationNumberIcon />}
              trend={`${urgentTicketCount} urgent`}
              subtitle="require attention"
              trendPositive={false}
            />
          </Grid>
        </Grid>

        {/* Asset Distribution Chart */}

        <Box sx={{ mt: 3 }}>
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12 }}>
              <QuickActions
                  onAddAsset={() => setIsAddAssetOpen(true)}
                  onAddClient={() => setIsAddClientOpen(true)}
                  onAddSoftware={() => setIsAddSoftwareOpen(true)}
                  onCreateTicket={() => setIsAddTicketOpen(true)}
              />
            </Grid>

            <Grid size={{ xs: 12, lg: 7 }}>
              <AssetDistributionChart assets={filteredAssets} />
            </Grid>

            <Grid size={{ xs: 12, lg: 5 }}>
              <TicketStatusChart tickets={dashboardTickets} />
            </Grid>  

            <Grid size={{ xs: 12 }}>
              <WarrantyExpiryTable assets={filteredAssets} />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <LicenseExpiryTable client={filters.client} />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <RecentAssetsTable assets={filteredAssets} />
            </Grid>
          </Grid>
        </Box>
      </Box>
      <AddAssetDialog
        open={isAddAssetOpen}
        onClose={() => setIsAddAssetOpen(false)}
        onSave={handleAddAsset}
        existingAssets={assets}
        clients={clients}
        nextAssetTag={`AST-${String(
          Math.max(
            0,
            ...assets.map((asset) =>
              Number(asset.assetTag.replace("AST-", ""))
            )
          ) + 1
        ).padStart(4, "0")}`}
      />
      <AddClientDialog
        open={isAddClientOpen}
        onClose={() => setIsAddClientOpen(false)}
        onSave={handleAddClient}
        nextClientId={
          Math.max(0, ...clients.map((client) => client.id)) + 1
        }
        nextClientCode={`CLI-${String(
          Math.max(
            0,
            ...clients.map((client) =>
              Number(client.clientCode.replace("CLI-", ""))
            )
          ) + 1
        ).padStart(4, "0")}`}
      /> 
      <AddSoftwareDialog
        open={isAddSoftwareOpen}
        onClose={() => setIsAddSoftwareOpen(false)}
        onSave={handleAddSoftware}
        nextSoftwareId={
          Math.max(0, ...software.map((item) => item.id)) + 1
        }
        clients={clients}
        existingSoftware={software}
      />
      <AddTicketDialog
        open={isAddTicketOpen}
        onClose={() => setIsAddTicketOpen(false)}
        onSave={handleAddTicket}
        clients={clients}
        nextTicketId={nextTicketId}
      />
      <Snackbar
        open={isSuccessOpen}
        autoHideDuration={4000}
        onClose={() => setIsSuccessOpen(false)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
      >
        <Alert
          onClose={() => setIsSuccessOpen(false)}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          {successMessage}
        </Alert>
      </Snackbar>
    </>   
  );
};

export default Dashboard;