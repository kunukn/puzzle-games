import { useDocumentTitle } from "@/app/useDocumentTitle";
import { Outlet } from "react-router";

/* The page's column. Each page draws its own top row, with the settings. */
export function Layout() {
  useDocumentTitle();

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 pt-3 pb-8 short:pt-1.5">
      <Outlet />
    </main>
  );
}
