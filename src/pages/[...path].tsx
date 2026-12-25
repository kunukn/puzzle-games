import { paths } from "@/app/paths";
import { Navigate } from "react-router";

/* Any unknown address goes back to the landing page. */
export function Component() {
  return <Navigate to={paths.home} replace />;
}
