import { useSelector } from "react-redux";
export default function ProtectedRoute({children,allowedRoles}) {
  allowedRoles = allowedRoles.split(",");
  
  const UserRole = useSelector(state => state.auth.role);

  if (!allowedRoles.includes(UserRole))  {
    return <div className="text-center mt-5">Access Denied. You do not have permission to view this page. Your Must be <strong>{allowedRoles.join(" Or ")}</strong>.</div>;
  }

  return children;
}