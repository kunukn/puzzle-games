import { LUCIDE_ICONS } from "./lucideIcons";

/* The app's own files as text, without this folder. */
const sources = import.meta.glob<string>(["../**/*.{ts,tsx}", "!./**"], {
  eager: true,
  query: "?raw",
  import: "default",
});

test("/_debug/icons lists exactly the Lucide icons the app imports", () => {
  const imported = Object.values(sources).flatMap((source) =>
    [...source.matchAll(/import \{([^}]*)\} from "lucide-react"/g)].flatMap(
      ([, names]) =>
        names
          .split(",")
          .map((name) => name.trim())
          .filter((name) => name && !name.startsWith("type ")),
    ),
  );

  expect(Object.keys(LUCIDE_ICONS).toSorted()).toEqual(
    [...new Set(imported)].toSorted(),
  );
});
