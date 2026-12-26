import { paths } from "@/app/paths";
import { SettingsSheet } from "@/components/layout/SettingsSheet";
import { Puzzle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Outlet, useMatch } from "react-router";

export function Layout() {
  const { t } = useTranslation();
  // Every other page leads with its own name instead.
  const isLanding = useMatch(paths.home) !== null;

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4">
      {/* Side columns of equal width keep the logo centred; settings at the end. */}
      <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 py-3 short:py-1.5">
        {isLanding && (
          <div className="col-start-2 flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-warning text-card">
              <Puzzle aria-hidden className="size-7" />
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-heading">
              {t("app.title")}
            </h1>
          </div>
        )}
        <div className="col-start-3 justify-self-end">
          <SettingsSheet />
        </div>
      </header>
      <main className="flex flex-1 flex-col pb-8">
        <Outlet />
      </main>
    </div>
  );
}
