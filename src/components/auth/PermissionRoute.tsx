import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import { useAppContext } from "../../context/AppContext";
import type { Permission } from "../../auth/rbac";

interface PermissionRouteProps {
  permission: Permission;
  children: ReactNode;
}

const PermissionRoute = ({ permission, children }: PermissionRouteProps) => {
  const { can } = useAppContext();

  return can(permission) ? <>{children}</> : <Navigate to="/" replace />;
};

export default PermissionRoute;
