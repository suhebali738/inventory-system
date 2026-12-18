
export interface DashboardAsset {
  id: number;
  assetName: string;
  assetTag: string;

  // Asset identification
  serialNumber?: string;
  manufacturer?: string;

  // Client information
  client: string;
  clientName: string;

  // Asset details
  assetType: string;
  status: string;
  assignedTo: string;

  // Purchase and warranty information
  purchaseDate: string;
  warrantyStartDate?: string;
  warrantyExpiry: string;
  warrantyStatus?: "active" | "expired" | "not_available";

  // Accidental Damage Protection
  adpStatus?: "active" | "expired" | "not_available";
  adpExpiryDate?: string;
}

export const dashboardAssets: DashboardAsset[] = [
  {
    id: 1,
    assetName: "Dell Latitude 5440",
    assetTag: "AST-0001",
    client: "abc",
    clientName: "ABC Pvt Ltd",
    assetType: "laptop",
    status: "active",
    assignedTo: "Rahul Sharma",
    purchaseDate: "2026-10-15",
    warrantyExpiry: "2026-11-05",
  },
  {
    id: 2,
    assetName: "HP ProDesk 400",
    assetTag: "AST-0002",
    client: "abc",
    clientName: "ABC Pvt Ltd",
    assetType: "desktop",
    status: "assigned",
    assignedTo: "Amit Kumar",
    purchaseDate: "2026-10-10",
    warrantyExpiry: "2026-12-08",
  },
  {
    id: 3,
    assetName: "Dell PowerEdge Server",
    assetTag: "AST-0003",
    client: "xyz",
    clientName: "XYZ Ltd",
    assetType: "server",
    status: "active",
    assignedTo: "IT Department",
    purchaseDate: "2026-09-20",
    warrantyExpiry: "2028-11-05",
  },
  {
    id: 4,
    assetName: "HP EliteBook 840",
    assetTag: "AST-0004",
    client: "xyz",
    clientName: "XYZ Ltd",
    assetType: "laptop",
    status: "repair",
    assignedTo: "Priya Verma",
    purchaseDate: "2026-09-15",
    warrantyExpiry: "2027-11-15",
  },
  {
    id: 5,
    assetName: "Cisco Switch",
    assetTag: "AST-0005",
    client: "pqr",
    clientName: "PQR Solutions",
    assetType: "network",
    status: "active",
    assignedTo: "IT Department",
    purchaseDate: "2026-08-20",
    warrantyExpiry: "2028-11-20",
  },
  {
    id: 6,
    assetName: "HP LaserJet Printer",
    assetTag: "AST-0006",
    client: "pqr",
    clientName: "PQR Solutions",
    assetType: "printer",
    status: "available",
    assignedTo: "Unassigned",
    purchaseDate: "2026-07-15",
    warrantyExpiry: "2029-11-05",
  },
  {
    id: 7,
    assetName: "Lenovo ThinkPad E14",
    assetTag: "AST-0007",
    client: "abc",
    clientName: "ABC Pvt Ltd",
    assetType: "laptop",
    status: "active",
    assignedTo: "Neha Singh",
    purchaseDate: "2026-10-25",
    warrantyExpiry: "2027-11-25",
  },
  {
    id: 8,
    assetName: "Dell OptiPlex 7010",
    assetTag: "AST-0008",
    client: "xyz",
    clientName: "XYZ Ltd",
    assetType: "desktop",
    status: "retired",
    assignedTo: "Vikas Gupta",
    purchaseDate: "2026-06-10",
    warrantyExpiry: "2028-11-10",
  },
  {
    id: 9,
    assetName: "FortiGate 60F",
    assetTag: "AST-0009",
    client: "abc",
    clientName: "ABC Pvt Ltd",
    assetType: "network",
    status: "assigned",
    assignedTo: "IT Department",
    purchaseDate: "2026-09-25",
    warrantyExpiry: "2029-09-25",
  },
  {
    id: 10,
    assetName: "HP ProBook 450",
    assetTag: "AST-0010",
    client: "pqr",
    clientName: "PQR Solutions",
    assetType: "laptop",
    status: "active",
    assignedTo: "Amit Kumar",
    purchaseDate: "2026-10-05",
    warrantyExpiry: "2027-10-05",
  },
];

export interface DashboardSoftware {
  id: number;
  softwareName: string;
  client: string;
  clientName: string;
  category: string;
  status: string;
  licenseType: string;
  licenseKey?: string;
  purchaseDate: string;
  expiryDate: string;
  quantity: number;
}

export const dashboardSoftware: DashboardSoftware[] = [
  {
    id: 1,
    softwareName: "Microsoft 365",
    client: "abc",
    clientName: "ABC Pvt Ltd",
    category: "Productivity",
    status: "active",
    licenseType: "Subscription",
    purchaseDate: "2025-11-10",
    expiryDate: "2026-11-10",
    quantity: 25,
  },
  {
    id: 2,
    softwareName: "Adobe Acrobat",
    client: "xyz",
    clientName: "XYZ Ltd",
    category: "Productivity",
    status: "active",
    licenseType: "Subscription",
    purchaseDate: "2025-12-15",
    expiryDate: "2026-12-15",
    quantity: 10,
  },
  {
    id: 3,
    softwareName: "QuickBooks",
    client: "pqr",
    clientName: "PQR Solutions",
    category: "Accounting",
    status: "active",
    licenseType: "Annual",
    purchaseDate: "2025-10-20",
    expiryDate: "2026-10-20",
    quantity: 5,
  },
  {
    id: 4,
    softwareName: "AutoCAD",
    client: "abc",
    clientName: "ABC Pvt Ltd",
    category: "Engineering",
    status: "active",
    licenseType: "Annual",
    purchaseDate: "2025-11-25",
    expiryDate: "2026-11-25",
    quantity: 8,
  },
  {
    id: 5,
    softwareName: "CorelDRAW",
    client: "xyz",
    clientName: "XYZ Ltd",
    category: "Design",
    status: "active",
    licenseType: "Perpetual",
    purchaseDate: "2026-01-10",
    expiryDate: "2027-01-10",
    quantity: 10,
  },
  {
    id: 6,
    softwareName: "Google Chrome",
    client: "pqr",
    clientName: "PQR Solutions",
    category: "Browser",
    status: "active",
    licenseType: "Free",
    purchaseDate: "2026-01-01",
    expiryDate: "2027-12-31",
    quantity: 5,
  },
];


export interface DashboardClient {
  id: number;
  clientCode: string;
  clientName: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  gstNumber: string;
  status: "active" | "inactive";
  createdDate: string;
}

export const dashboardClients: DashboardClient[] = [
  {
    id: 1,
    clientCode: "CLI-0001",
    clientName: "ABC Pvt Ltd",
    contactPerson: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    gstNumber: "",
    status: "active",
    createdDate: "2026-01-01",
  },
  {
    id: 2,
    clientCode: "CLI-0002",
    clientName: "XYZ Ltd",
    contactPerson: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    gstNumber: "",
    status: "active",
    createdDate: "2026-01-01",
  },
  {
    id: 3,
    clientCode: "CLI-0003",
    clientName: "PQR Solutions",
    contactPerson: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    gstNumber: "",
    status: "active",
    createdDate: "2026-01-01",
  },
];

export interface DashboardEmployee {
  id: number;
  employeeCode: string;
  employeeName: string;
  email: string;
  phone: string;
  department: string;
  city: string;
  status: "active" | "inactive";
  createdDate: string;
}

export const dashboardEmployees: DashboardEmployee[] = [
  {
    id: 1,
    employeeCode: "EMP-0001",
    employeeName: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    phone: "9876543210",
    department: "IT",
    city: "Mumbai",
    status: "active",
    createdDate: "2026-01-05",
  },
  {
    id: 2,
    employeeCode: "EMP-0002",
    employeeName: "Amit Kumar",
    email: "amit.kumar@example.com",
    phone: "9876543211",
    department: "IT",
    city: "Pune",
    status: "active",
    createdDate: "2026-01-08",
  },
  {
    id: 3,
    employeeCode: "EMP-0003",
    employeeName: "Priya Verma",
    email: "priya.verma@example.com",
    phone: "9876543212",
    department: "Operations",
    city: "Mumbai",
    status: "active",
    createdDate: "2026-02-12",
  },
  {
    id: 4,
    employeeCode: "EMP-0004",
    employeeName: "Neha Singh",
    email: "neha.singh@example.com",
    phone: "9876543213",
    department: "Finance",
    city: "Pune",
    status: "active",
    createdDate: "2026-03-01",
  },
  {
    id: 5,
    employeeCode: "EMP-0005",
    employeeName: "Vikas Gupta",
    email: "vikas.gupta@example.com",
    phone: "9876543214",
    department: "Operations",
    city: "Nashik",
    status: "inactive",
    createdDate: "2026-03-15",
  },
];

export interface DashboardTicket {
  id: number;
  ticketId: string;
  client: number;
  clientName: string;
  subject: string;
  description: string;
  category: string;
  priority: "Low" | "Medium" | "High" | "Critical";
  assignedTo: string;
  status: "Open" | "In Progress" | "Pending" | "Resolved" | "Closed";
  createdDate: string;
}
