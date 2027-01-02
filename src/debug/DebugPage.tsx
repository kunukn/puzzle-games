import { paths } from "@/app/paths";
import { Link } from "react-router";

const linkClass =
  "font-semibold text-heading underline underline-offset-4 hover:text-foreground";

/*
 * /_debug: every debug page and tool in one place. Linked only from
 * the settings on localhost. Developer-only, so plain English.
 */
export function DebugPage() {
  return (
    <div className="flex flex-col gap-6">
      <meta name="robots" content="noindex" />
      <div className="flex flex-col gap-1">
        <Link
          to={paths.home}
          className="self-start text-sm text-subtle underline underline-offset-4 hover:text-foreground"
        >
          Home page
        </Link>
        <h2 className="text-2xl font-bold tracking-tight text-heading">
          Debug
        </h2>
      </div>
      <ul className="flex flex-col gap-4">
        <li className="flex flex-col gap-0.5">
          <Link to={paths.debugColors} className={linkClass}>
            Colors
          </Link>
          <span className="text-sm text-subtle">
            Every color of the app, in light and dark.
          </span>
        </li>
        <li className="flex flex-col gap-0.5">
          <Link to={paths.debugIcons} className={linkClass}>
            Icons
          </Link>
          <span className="text-sm text-subtle">
            The pictures drawn for the app and its games, and every Lucide icon
            in use. River Crossing has its own page.
          </span>
        </li>
        <li className="flex flex-col gap-0.5">
          {/*
           * A full page load, not a <Link>: main.tsx checks for the flag only
           * at startup.
           */}
          <a
            href={`${import.meta.env.BASE_URL}?debug_rainbow=1`}
            className={linkClass}
          >
            Rainbow outlines
          </a>
          <span className="text-sm text-subtle">
            Reloads the app with every element outlined. Alt+Shift+R toggles it.
          </span>
        </li>
      </ul>
      <h3 className="text-lg font-bold text-heading">River Crossing</h3>
      <ul className="flex flex-col gap-4">
        <li className="flex flex-col gap-0.5">
          <Link to={paths.debugRiverAnimations} className={linkClass}>
            Animations
          </Link>
          <span className="text-sm text-subtle">
            Every animal that jumps into the kangaroo's pouch and out again.
          </span>
        </li>
        <li className="flex flex-col gap-0.5">
          <Link to={paths.debugRiverIcons} className={linkClass}>
            Icons
          </Link>
          <span className="text-sm text-subtle">
            The captain, everyone who sails, and the warning sign.
          </span>
        </li>
        <li className="flex flex-col gap-0.5">
          <Link to={paths.debugRiverLevels} className={linkClass}>
            Levels
          </Link>
          <span className="text-sm text-subtle">
            Every level in order, with who sails and its difficulty.
          </span>
        </li>
        <li className="flex flex-col gap-0.5">
          <Link to={paths.debugRiverLosses} className={linkClass}>
            Losses
          </Link>
          <span className="text-sm text-subtle">
            Every chase and everyone who gets eaten, to play again and again.
          </span>
        </li>
        <li className="flex flex-col gap-0.5">
          <Link to={paths.debugRiverScenes} className={linkClass}>
            River scenes
          </Link>
          <span className="text-sm text-subtle">
            Every look of the scene on any level, playable.
          </span>
        </li>
        <li className="flex flex-col gap-0.5">
          <Link to={paths.debugRiverScenery} className={linkClass}>
            Scenery
          </Link>
          <span className="text-sm text-subtle">
            What differs from scene to scene, close up: ducks, fish, grass,
            stones and more.
          </span>
        </li>
        <li className="flex flex-col gap-0.5">
          <Link to={paths.debugRiverSounds} className={linkClass}>
            Sounds
          </Link>
          <span className="text-sm text-subtle">
            Every voice and sound in the game, with all of its variants.
          </span>
        </li>
      </ul>
    </div>
  );
}
