
import type { ReactNode } from "react";

import AppsIcon from "@mui/icons-material/Apps";
import AddIcon from "@mui/icons-material/Add";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import GroupsIcon from "@mui/icons-material/Groups";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import AssessmentIcon from "@mui/icons-material/Assessment";

import { useAppContext } from "../../context/AppContext";
import type { Permission } from "../../auth/rbac";

import {
  Box,
  Button,
  Paper,
  Typography,
} from "@mui/material";

interface QuickAction {
  label: string;
  icon: ReactNode;
  onClick: () => void;
  permission: Permission;
}

interface QuickActionsProps {
  onAddAsset: () => void;
  onAddClient: () => void;
  onAddSoftware: () => void;
  onCreateTicket: () => void;
}

const QuickActions = ({
  onAddAsset,
  onAddClient,
  onAddSoftware,
  onCreateTicket,
}: QuickActionsProps) => {
  const { can } = useAppContext();

  const actions: QuickAction[] = [
    {
      label: "Add Asset",
      icon: <AddIcon />,
      onClick: onAddAsset,
      permission: "assets:manage",
    },
    {
      label: "Add Client",
      icon: <GroupsIcon />,
      onClick: onAddClient,
      permission: "clients:manage",
    },
    {
      label: "Add Software",
      icon: <AppsIcon />,
      onClick: onAddSoftware,
      permission: "software:manage",
    },
    {
      label: "Create Ticket",
      icon: <ConfirmationNumberIcon />,
      onClick: onCreateTicket,
      permission: "tickets:create",
    },
    {
      label: "Assign Asset",
      icon: <AssignmentTurnedInIcon />,
      onClick: () => {
        console.log("Assign Asset clicked");
      },
      permission: "assets:manage",
    },
    {
      label: "Asset Register",
      icon: <Inventory2Icon />,
      onClick: () => {
        console.log("Asset Register clicked");
      },
      permission: "assets:view",
    },
    {
      label: "Reports",
      icon: <AssessmentIcon />,
      onClick: () => {
        console.log("Reports clicked");
      },
      permission: "reports:view",
    },
  ];

  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        p: 3,
      }}
    >
      <Box sx={{ mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Quick Actions
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Frequently used inventory operations
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "1fr 1fr",
            lg: "1fr 1fr",
          },
          gap: 1.5,
        }}
      >
        {actions.filter((action) => can(action.permission)).map((action) => (
          <Button
            key={action.label}
            variant="outlined"
            startIcon={action.icon}
            onClick={action.onClick}
            sx={{
              justifyContent: "flex-start",
              textTransform: "none",
              py: 1.4,
              px: 2,
              borderRadius: 1.5,
            }}
          >
            {action.label}
          </Button>
        ))}
      </Box>
    </Paper>
  );
};

export default QuickActions;
