import { paths } from "@/app/paths";
import { cn } from "@/utils/cn";
import { Link } from "react-router";
import { COLOR_TOKENS } from "./colorTokens";

/*
 * /_debug/colors: the app's color theme, light and dark side by side whatever
 * the setting. Developer-only, so plain English.
 */
export function ColorsPage() {
  return (
    <div className="flex flex-col gap-8">
      <meta name="robots" content="noindex" />
      <div className="flex flex-col gap-1">
        <Link
          to={paths.debug}
          className="self-start text-sm text-subtle underline underline-offset-4 hover:text-foreground"
        >
          All debug pages
        </Link>
        <h2 className="text-2xl font-bold tracking-tight text-heading">
          Colors
        </h2>
      </div>

      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-0.5">
          <h3 className="text-lg font-bold text-heading">Theme</h3>
          <code className="text-xs text-subtle">src/index.css</code>
          <p className="text-sm text-subtle">
            Light on the left, dark on the right.
          </p>
        </div>
        <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
          {COLOR_TOKENS.map(({ name, light, dark, note, tailwindNames }) => (
            <li key={name} className="flex items-start gap-3">
              <span className="flex shrink-0 overflow-hidden rounded-lg border border-input">
                {/* On each theme's own page colour, as some are see-through. */}
                <Swatch color={light} pageClassName="bg-slate-100" />
                <Swatch color={dark} pageClassName="bg-slate-900" />
              </span>
              <span className="flex min-w-0 flex-col">
                <code className="font-semibold text-heading">{name}</code>
                <span className="text-xs text-subtle">
                  {tailwindNames ?? `${toLabel(light)} / ${toLabel(dark)}`}
                </span>
                {note && <span className="text-sm text-subtle">{note}</span>}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/* "var(--slate-100)" → "slate-100"; other colours as they are. */
function toLabel(color: string) {
  return color.replace(/^var\(--(.+)\)$/, "$1");
}

type SwatchProps = {
  color: string;
  pageClassName: string;
};

function Swatch({ color, pageClassName }: SwatchProps) {
  return (
    <span className={cn("size-12", pageClassName)}>
      <span className="block size-full" style={{ backgroundColor: color }} />
    </span>
  );
}
