import { paths } from "@/app/paths";
import { SettingsSheet } from "@/components/layout/SettingsSheet";
import { Puzzle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, Outlet } from "react-router";

export function Layout() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4">
      {/* Side columns of equal width keep the logo centred; settings at the end. */}
      <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 py-3 short:py-1.5">
        {/* The logo and title lead home from every page. */}
        <Link
          to={paths.home}
          className="col-start-2 flex items-center gap-3 rounded-xl [-webkit-tap-highlight-color:transparent] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <span className="grid size-11 place-items-center rounded-xl bg-warning text-card">
            <Puzzle aria-hidden className="size-7" />
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-heading">
            {t("app.title")}
          </h1>
        </Link>
        <div className="justify-self-end">
          <SettingsSheet />
        </div>
      </header>
      <main className="flex flex-1 flex-col pb-8">
        <Outlet />
      </main>
    </div>
  );
}
