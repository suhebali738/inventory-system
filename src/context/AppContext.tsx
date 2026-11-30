
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import {
  dashboardClients as initialClients,
  type DashboardClient,
} from "../data/dashboardData";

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

// Context Interface
interface AppContextType {
  // Client Data
  dashboardClients: DashboardClient[];
  addClient: (client: Omit<DashboardClient, "id">) => void;
  nextClientId: number;
  nextClientCode: string;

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
  const [dashboardTickets, setDashboardTickets] =
    useState<DashboardTicket[]>(initialTickets);
    // Shared Ticket History
    const [ticketHistory, setTicketHistory] = useState<
      TicketHistoryEntry[]
    >([]);
    // Shared Client Data
    const [dashboardClients, setDashboardClients] =
      useState<DashboardClient[]>(initialClients);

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

  // Generate Next Ticket Number
  const nextTicketId = `TKT-${String(
    Math.max(
      0,
      ...dashboardTickets.map((ticket) =>
        Number(ticket.ticketId.replace("TKT-", ""))
      )
    ) + 1
  ).padStart(4, "0")}`;

  // Add Ticket
  const addTicket = (newTicket: Omit<DashboardTicket, "id">) => {
    setDashboardTickets((prevTickets) => {
      const nextId =
        Math.max(0, ...prevTickets.map((ticket) => ticket.id)) + 1;

      return [
        ...prevTickets,
        {
          ...newTicket,
          id: nextId,
        },
      ];
    });
  };

  // Update Ticket
  const updateTicket = (
    id: number,
    updatedTicket: Partial<DashboardTicket>
  ) => {
    setDashboardTickets((prevTickets) =>
      prevTickets.map((ticket) =>
        ticket.id === id ? { ...ticket, ...updatedTicket } : ticket
      )
    );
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
        // Client Data
        dashboardClients,
        addClient,
        nextClientId,
        nextClientCode,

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
