
import {
  createContext,
  useEffect,
  useContext,
  useState,
  type ReactNode,
} from "react";

import {
  dashboardClients as initialClients,
  dashboardAssets as initialAssets,
  dashboardEmployees as initialEmployees,
  dashboardSoftware as initialSoftware,
  type DashboardClient,
  type DashboardAsset,
  type DashboardEmployee,
  type DashboardSoftware,
} from "../data/dashboardData";
import {
  hasPermissionForRole,
  isAppRole,
  type AppRole,
  type Permission,
} from "../auth/rbac";

// Ticket Interface
export interface DashboardTicket {
  id: number;
  ticketId: string;
  client: number;
  clientName: string;
  subject: string;
  description: string;
  category: string;
  priority: "Low" | "Medium" | "High" | "Critical";
  status: "Open" | "In Progress" | "Pending" | "Resolved" | "Closed";
  assignedTo: string;
  createdDate: string;
}

// Ticket History Interface
export interface TicketHistoryEntry {
  id: number;
  ticketRecordId: number;
  ticketId: string;
  action: string;
  field?: string;
  oldValue?: string;
  newValue?: string;
  changedBy: string;
  changedAt: string;
}

// Asset History Interface
export interface AssetHistoryEntry {
  id: number;
  assetRecordId: number;
  assetTag: string;
  action: string;
  field?: string;
  oldValue?: string;
  newValue?: string;
  changedBy: string;
  changedAt: string;
}

// Context Interface
interface AppContextType {
  currentRole: AppRole;
  setCurrentRole: (role: AppRole) => void;
  can: (permission: Permission) => boolean;

  // Client Data
  dashboardClients: DashboardClient[];
  addClient: (client: Omit<DashboardClient, "id">) => void;
  updateClient: (
    id: number,
    updatedClient: Partial<DashboardClient>
  ) => void;
  deleteClient: (id: number) => void;
  nextClientId: number;
  nextClientCode: string;

  // Employee Data
  dashboardEmployees: DashboardEmployee[];
  addEmployee: (employee: Omit<DashboardEmployee, "id">) => void;
  nextEmployeeId: number;
  nextEmployeeCode: string;

  // Software Data
  dashboardSoftware: DashboardSoftware[];
  addSoftware: (software: Omit<DashboardSoftware, "id">) => void;
  nextSoftwareId: number;

  // Asset Data
  dashboardAssets: DashboardAsset[];
  addAsset: (asset: Omit<DashboardAsset, "id">) => void;
  updateAsset: (id: number, updatedAsset: Partial<DashboardAsset>) => void;
  deleteAsset: (id: number) => void;
  nextAssetId: number;
  // Asset History
  assetHistory: AssetHistoryEntry[];
  // Ticket Data
  dashboardTickets: DashboardTicket[];
  addTicket: (ticket: Omit<DashboardTicket, "id">) => void;
  updateTicket: (id: number, updatedTicket: Partial<DashboardTicket>) => void;
  deleteTicket: (id: number) => void;
  nextTicketId: string;
  // Ticket History
  ticketHistory: TicketHistoryEntry[];

}

// Initial Ticket Data
const initialTickets: DashboardTicket[] = [
  {
    id: 1,
    ticketId: "TKT-0001",
    client: 1,
    clientName: "ABC Pvt Ltd",
    subject: "Email Configuration",
    description: "Email configuration support",
    category: "Other",
    priority: "High",
    status: "Open",
    assignedTo: "Unassigned",
    createdDate: "2026-11-01",
  },
  {
    id: 2,
    ticketId: "TKT-0002",
    client: 2,
    clientName: "XYZ Ltd",
    subject: "Laptop Issue",
    description: "Laptop troubleshooting",
    category: "Hardware",
    priority: "Medium",
    status: "Open",
    assignedTo: "Unassigned",
    createdDate: "2026-11-02",
  },
  {
    id: 3,
    ticketId: "TKT-0003",
    client: 3,
    clientName: "PQR Solutions",
    subject: "Network Issue",
    description: "Network connectivity problem",
    category: "Network",
    priority: "High",
    status: "Open",
    assignedTo: "Unassigned",
    createdDate: "2026-11-03",
  },
  {
    id: 4,
    ticketId: "TKT-0004",
    client: 1,
    clientName: "ABC Pvt Ltd",
    subject: "Software Installation",
    description: "Software installation request",
    category: "Software",
    priority: "Low",
    status: "Closed",
    assignedTo: "Unassigned",
    createdDate: "2026-11-04",
  },
  {
    id: 5,
    ticketId: "TKT-0005",
    client: 2,
    clientName: "XYZ Ltd",
    subject: "Printer Issue",
    description: "Printer troubleshooting",
    category: "Hardware",
    priority: "Low",
    status: "Open",
    assignedTo: "Unassigned",
    createdDate: "2026-11-05",
  },
  {
    id: 6,
    ticketId: "TKT-0006",
    client: 3,
    clientName: "PQR Solutions",
    subject: "Server Maintenance",
    description: "Server maintenance request",
    category: "Hardware",
    priority: "Medium",
    status: "In Progress",
    assignedTo: "Unassigned",
    createdDate: "2026-11-06",
  },
  {
    id: 7,
    ticketId: "TKT-0007",
    client: 1,
    clientName: "ABC Pvt Ltd",
    subject: "VPN Connection",
    description: "VPN connectivity problem",
    category: "Network",
    priority: "High",
    status: "Open",
    assignedTo: "Unassigned",
    createdDate: "2026-11-07",
  },
  {
    id: 8,
    ticketId: "TKT-0008",
    client: 2,
    clientName: "XYZ Ltd",
    subject: "Antivirus Update",
    description: "Antivirus update completed",
    category: "Software",
    priority: "Medium",
    status: "Closed",
    assignedTo: "Unassigned",
    createdDate: "2026-11-08",
  },
];

// Create Context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Context Provider
export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentRole, setCurrentRole] = useState<AppRole>(() => {
    const savedRole = window.localStorage.getItem("inventory-demo-role");
    return isAppRole(savedRole) ? savedRole : "Admin";
  });

  useEffect(() => {
    window.localStorage.setItem("inventory-demo-role", currentRole);
  }, [currentRole]);

  const [dashboardTickets, setDashboardTickets] =
    useState<DashboardTicket[]>(initialTickets);
    // Shared Asset Data
    const [dashboardAssets, setDashboardAssets] =
      useState<DashboardAsset[]>(initialAssets);

    // Shared Asset History
    const [assetHistory, setAssetHistory] = 
      useState<AssetHistoryEntry[]>([]);

    // Generate Next Asset ID
    const nextAssetId =
      Math.max(0, ...dashboardAssets.map((asset) => asset.id)) + 1;
    // Shared Ticket History
    const [ticketHistory, setTicketHistory] = useState<
      TicketHistoryEntry[]
    >([]);
    // Shared Client Data
    const [dashboardClients, setDashboardClients] =
      useState<DashboardClient[]>(initialClients);

    // Shared Employee Data
    const [dashboardEmployees, setDashboardEmployees] =
      useState<DashboardEmployee[]>(initialEmployees);

    // Shared Software Data
    const [dashboardSoftware, setDashboardSoftware] =
      useState<DashboardSoftware[]>(initialSoftware);

    // Generate Next Software ID
    const nextSoftwareId =
      Math.max(0, ...dashboardSoftware.map((software) => software.id)) + 1;

    // Add Software
    const addSoftware = (newSoftware: Omit<DashboardSoftware, "id">) => {
      setDashboardSoftware((previousSoftware) => {
        const nextId =
          Math.max(0, ...previousSoftware.map((software) => software.id)) + 1;

        return [
          ...previousSoftware,
          {
            ...newSoftware,
            id: nextId,
          },
        ];
      });
    };

    // Generate Next Employee ID and Code
    const nextEmployeeId =
      Math.max(0, ...dashboardEmployees.map((employee) => employee.id)) + 1;
    const nextEmployeeCode = `EMP-${String(
      Math.max(
        0,
        ...dashboardEmployees.map(
          (employee) =>
            Number(employee.employeeCode.replace("EMP-", "")) || 0
        )
      ) + 1
    ).padStart(4, "0")}`;

    // Add Employee
    const addEmployee = (newEmployee: Omit<DashboardEmployee, "id">) => {
      setDashboardEmployees((previousEmployees) => {
        const nextId =
          Math.max(0, ...previousEmployees.map((employee) => employee.id)) + 1;

        return [
          ...previousEmployees,
          {
            ...newEmployee,
            id: nextId,
          },
        ];
      });
    };

    // Generate Next Client ID
    const nextClientId =
      Math.max(0, ...dashboardClients.map((client) => client.id)) + 1;

    // Generate Next Client Code
    const nextClientCode = `CLI-${String(
      Math.max(
        0,
        ...dashboardClients.map((client) =>
          Number(client.clientCode.replace("CLI-", ""))
        )
      ) + 1
    ).padStart(4, "0")}`;

    // Add Client
    const addClient = (newClient: Omit<DashboardClient, "id">) => {
      setDashboardClients((prevClients) => {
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
    };

    // Update Client
    const updateClient = (
      id: number,
      updatedClient: Partial<DashboardClient>
    ) => {
      setDashboardClients((prevClients) =>
        prevClients.map((client) =>
          client.id === id
            ? { ...client, ...updatedClient }
            : client
        )
      );
    };

    // Delete Client
    const deleteClient = (id: number) => {
      setDashboardClients((prevClients) =>
        prevClients.filter((client) => client.id !== id)
      );
    };

    // Add Asset + Record History
    const addAsset = (newAsset: Omit<DashboardAsset, "id">) => {
      const nextId =
        Math.max(0, ...dashboardAssets.map((asset) => asset.id)) + 1;

      const newAssetRecord: DashboardAsset = {
        ...newAsset,
        id: nextId,
      };

      setDashboardAssets((prevAssets) => [
        ...prevAssets,
        newAssetRecord,
      ]);

      setAssetHistory((prevHistory) => [
        ...prevHistory,
        {
          id: Date.now(),
          assetRecordId: nextId,
          assetTag: newAsset.assetTag,
          action: "Asset Created",
          changedBy: "Admin",
          changedAt: new Date().toISOString(),
        },
      ]);
    };

    // Update Asset + Record History
    const updateAsset = (
      id: number,
      updatedAsset: Partial<DashboardAsset>
    ) => {
      const existingAsset = dashboardAssets.find(
        (asset) => asset.id === id
      );

      if (!existingAsset) return;

      const fieldsToTrack: {
        key: keyof DashboardAsset;
        label: string;
      }[] = [
        { key: "client", label: "Client ID" },
        { key: "clientName", label: "Client Name" },
        { key: "assignedTo", label: "Assigned To" },
        { key: "status", label: "Asset Status" },
        { key: "warrantyStartDate", label: "Warranty Start Date" },
        { key: "warrantyExpiry", label: "Warranty Expiry" },
        { key: "warrantyStatus", label: "Warranty Status" },
        { key: "adpStatus", label: "ADP Status" },
        { key: "adpExpiryDate", label: "ADP Expiry Date" },
      ];

      const changedFields = fieldsToTrack.filter(
        ({ key }) =>
          updatedAsset[key] !== undefined &&
          updatedAsset[key] !== existingAsset[key]
      );

      setDashboardAssets((prevAssets) =>
        prevAssets.map((asset) =>
          asset.id === id
            ? { ...asset, ...updatedAsset }
            : asset
        )
      );

      if (changedFields.length > 0) {
        const changedAt = new Date().toISOString();

        setAssetHistory((prevHistory) => [
          ...prevHistory,
          ...changedFields.map(({ key, label }, index) => ({
            id: Date.now() + index,
            assetRecordId: id,
            assetTag: existingAsset.assetTag,
            action: "Asset Updated",
            field: label,
            oldValue: String(existingAsset[key] ?? ""),
            newValue: String(updatedAsset[key] ?? ""),
            changedBy: "Admin",
            changedAt,
          })),
        ]);
      }
    };

    // Delete Asset + Record History
    const deleteAsset = (id: number) => {
      const existingAsset = dashboardAssets.find(
        (asset) => asset.id === id
      );

      if (!existingAsset) return;

      setDashboardAssets((prevAssets) =>
        prevAssets.filter((asset) => asset.id !== id)
      );

      setAssetHistory((prevHistory) => [
        ...prevHistory,
        {
          id: Date.now(),
          assetRecordId: id,
          assetTag: existingAsset.assetTag,
          action: "Asset Deleted",
          changedBy: "Admin",
          changedAt: new Date().toISOString(),
        },
      ]);
    };

  // Generate Next Ticket Number
  const nextTicketId = `TKT-${String(
    Math.max(
      0,
      ...dashboardTickets.map((ticket) =>
        Number(ticket.ticketId.replace("TKT-", ""))
      )
    ) + 1
  ).padStart(4, "0")}`;

  
  // Add Ticket + Record History
  const addTicket = (newTicket: Omit<DashboardTicket, "id">) => {
    const nextId =
      Math.max(0, ...dashboardTickets.map((ticket) => ticket.id)) + 1;

    const newTicketRecord: DashboardTicket = {
      ...newTicket,
      id: nextId,
    };

    setDashboardTickets((prevTickets) => [
      ...prevTickets,
      newTicketRecord,
    ]);

    setTicketHistory((prevHistory) => [
      ...prevHistory,
      {
        id: Date.now(),
        ticketRecordId: nextId,
        ticketId: newTicket.ticketId,
        action: "Ticket Created",
        changedBy: "Admin",
        changedAt: new Date().toISOString(),
      },
    ]);
  };


  
// Update Ticket + Record History
const updateTicket = (
  id: number,
  updatedTicket: Partial<DashboardTicket>
) => {
  const existingTicket = dashboardTickets.find(
    (ticket) => ticket.id === id
  );

  if (!existingTicket) return;

  const fieldsToTrack: {
    key: keyof DashboardTicket;
    label: string;
  }[] = [
    { key: "subject", label: "Subject" },
    { key: "description", label: "Description" },
    { key: "category", label: "Category" },
    { key: "priority", label: "Priority" },
    { key: "status", label: "Status" },
    { key: "assignedTo", label: "Assigned To" },
  ];

  const changedFields = fieldsToTrack.filter(
    ({ key }) =>
      updatedTicket[key] !== undefined &&
      updatedTicket[key] !== existingTicket[key]
  );

  setDashboardTickets((prevTickets) =>
    prevTickets.map((ticket) =>
      ticket.id === id
        ? { ...ticket, ...updatedTicket }
        : ticket
    )
  );

  if (changedFields.length > 0) {
    const changedAt = new Date().toISOString();

    setTicketHistory((prevHistory) => [
      ...prevHistory,
      ...changedFields.map(({ key, label }, index) => ({
        id: Date.now() + index,
        ticketRecordId: id,
        ticketId: existingTicket.ticketId,
        action: "Ticket Updated",
        field: label,
        oldValue: String(existingTicket[key]),
        newValue: String(updatedTicket[key]),
        changedBy: "Admin",
        changedAt,
      })),
    ]);
  }
};


  // Delete Ticket
  const deleteTicket = (id: number) => {
    setDashboardTickets((prevTickets) =>
      prevTickets.filter((ticket) => ticket.id !== id)
    );
  };

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        can: (permission) => hasPermissionForRole(currentRole, permission),

        // Asset Data
        dashboardAssets,
        addAsset,
        updateAsset,
        deleteAsset,
        nextAssetId,
        // Asset History
        assetHistory,
        // Client Data
        dashboardClients,
        addClient,
        updateClient,
        deleteClient,
        nextClientId,
        nextClientCode,

        // Employee Data
        dashboardEmployees,
        addEmployee,
        nextEmployeeId,
        nextEmployeeCode,

        // Software Data
        dashboardSoftware,
        addSoftware,
        nextSoftwareId,

        // Ticket Data
        dashboardTickets,
        addTicket,
        updateTicket,
        deleteTicket,
        nextTicketId,
        ticketHistory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// Custom Hook
export const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }

  return context;
};
