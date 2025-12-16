import { Outlet } from "react-router-dom";
import { Banner } from "@/shared/ui/banner/banner.jsx";

/**
 * Layout component that renders a main container and an Outlet for nested authentication routes.
 * @returns {JSX.Element} The layout element containing a <main> element with an <Outlet /> for nested routes.
 */
export function AuthLayout() {
  return (
    <>
      <main>
        <Outlet />
      </main>
    </>
  );
}