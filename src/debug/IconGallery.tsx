import { cn } from "@/utils/cn";
import { type ReactNode, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { DebugPageHeader } from "./DebugPageHeader";

type Icon = {
  name: string;
  render: (className: string) => ReactNode;
  /* Twice as wide as the others in its group. */
  isWide?: boolean;
  /* Puts it in the "Go to" list at the top, and in links like `#kangaroo`. */
  jumpName?: string;
};

export type IconGroup = {
  title: string;
  /* Where the drawings are. */
  source: string;
  note: string;
  /* When the app draws them larger than `SIZE_CLASSES`. */
  isLarge?: boolean;
  icons: Icon[];
};

/* Close to the size the app draws them at, then large enough to inspect. */
const SIZE_CLASSES = ["size-7", "size-14"];

/*
 * As in River Crossing's rule strip, then as on its shore in a large window
 * (94px; 58px on the smallest phones). Only a height, so the cow gets its full
 * width.
 */
const LARGE_SIZE_CLASSES = ["h-7", "h-23.5"];

/* "The owl's eyes" → "the-owls-eyes", for links like `#markings`. */
function toHeadingId(title: string) {
  return title
    .toLowerCase()
    .replaceAll("'", "")
    .replaceAll(/[^a-z0-9]+/g, "-");
}

/* A debug page of icons in titled groups, each icon at two sizes. */
export function IconGallery({
  title: pageTitle,
  groups,
}: {
  title: string;
  groups: IconGroup[];
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const jumpNames = groups
    .flatMap(({ icons }) => icons.flatMap(({ jumpName }) => jumpName ?? []))
    .toSorted();

  /*
   * The browser looks for the heading before this page's chunk has loaded, so
   * it has to be scrolled to once it's there. Not only when the hash changes:
   * the same animal can be picked twice.
   */
  useEffect(() => {
    const { hash } = location;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [location]);

  return (
    <div className="flex flex-col gap-8">
      <DebugPageHeader title={pageTitle} />
      {jumpNames.length > 0 && (
        <label className="flex items-center gap-2 self-start">
          Go to
          <select
            // Always back to the first option, so any can be picked again.
            value=""
            onChange={(event) => navigate({ hash: event.target.value })}
            className="rounded-md border border-input bg-card p-1"
          >
            <option value="" disabled>
              Pick one
            </option>
            {jumpNames.map((jumpName) => (
              <option key={jumpName}>{jumpName}</option>
            ))}
          </select>
        </label>
      )}
      {groups.map(({ title, source, note, isLarge, icons }) => (
        <section key={title} className="flex flex-col gap-3">
          <div className="flex flex-col gap-0.5">
            <h3
              id={toHeadingId(title)}
              className="text-lg font-bold text-heading"
            >
              {title}
            </h3>
            <p className="text-sm text-subtle">{note}</p>
            <code className="text-xs break-all text-subtle">{source}</code>
          </div>
          <ul
            className={cn(
              "grid gap-3",
              isLarge
                ? "grid-cols-[repeat(auto-fill,minmax(10.5rem,1fr))]"
                : "grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))]",
            )}
          >
            {icons.map(({ name, render, isWide, jumpName }) => (
              <li
                key={name}
                id={jumpName}
                className={cn(
                  "flex scroll-mt-3 flex-col gap-2 rounded-lg bg-card p-3",
                  // Narrower windows have one column, wide enough for it.
                  isWide && "min-[25rem]:col-span-2",
                )}
              >
                <div className="flex items-center gap-4 text-heading">
                  {(isLarge ? LARGE_SIZE_CLASSES : SIZE_CLASSES).map(
                    (sizeClass) => (
                      <span key={sizeClass} className="contents">
                        {render(cn("shrink-0", sizeClass))}
                      </span>
                    ),
                  )}
                </div>
                <span className="text-sm font-semibold text-heading">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
