export const appRoles = ["Admin", "Manager", "Staff", "Viewer"] as const;

export type AppRole = (typeof appRoles)[number];

export const permissions = [
  "dashboard:view",
  "clients:view",
  "clients:manage",
  "employees:view",
  "employees:manage",
  "assets:view",
  "assets:manage",
  "hardware:view",
  "software:view",
  "software:manage",
  "licenses:view",
  "tickets:view",
  "tickets:create",
  "tickets:update",
  "reports:view",
  "settings:view",
] as const;

export type Permission = (typeof permissions)[number];

const businessViewPermissions: Permission[] = [
  "dashboard:view",
  "clients:view",
  "employees:view",
  "assets:view",
  "hardware:view",
  "software:view",
  "licenses:view",
  "tickets:view",
  "reports:view",
];

const managerPermissions: Permission[] = [
  ...businessViewPermissions,
  "clients:manage",
  "employees:manage",
  "assets:manage",
  "software:manage",
  "tickets:create",
  "tickets:update",
];

const rolePermissions: Record<AppRole, readonly Permission[]> = {
  Admin: permissions,
  Manager: managerPermissions,
  Staff: [...businessViewPermissions, "tickets:create", "tickets:update"],
  Viewer: businessViewPermissions,
};

export const roleDescriptions: Record<AppRole, string> = {
  Admin: "Full access, including role-based access settings.",
  Manager: "Manage all business areas, but not RBAC settings.",
  Staff: "View business pages and create or update support tickets.",
  Viewer: "Read-only access to business pages and company reports.",
};

export const permissionMatrix: {
  label: string;
  permission: Permission;
}[] = [
  { label: "View dashboard", permission: "dashboard:view" },
  { label: "View clients", permission: "clients:view" },
  { label: "Manage clients", permission: "clients:manage" },
  { label: "View employees", permission: "employees:view" },
  { label: "Manage employees", permission: "employees:manage" },
  { label: "View assets and hardware", permission: "assets:view" },
  { label: "Manage assets and hardware", permission: "assets:manage" },
  { label: "View software", permission: "software:view" },
  { label: "Manage software and licenses", permission: "software:manage" },
  { label: "View licenses", permission: "licenses:view" },
  { label: "View tickets", permission: "tickets:view" },
  { label: "Create tickets", permission: "tickets:create" },
  { label: "Update tickets", permission: "tickets:update" },
  { label: "View and download reports", permission: "reports:view" },
  { label: "Manage RBAC settings", permission: "settings:view" },
];

export const isAppRole = (value: string | null): value is AppRole =>
  appRoles.some((role) => role === value);

export const hasPermissionForRole = (
  role: AppRole,
  permission: Permission
) => rolePermissions[role].includes(permission);
