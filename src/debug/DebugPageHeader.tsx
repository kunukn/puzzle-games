import { paths } from "@/app/paths";
import { Link } from "react-router";

/*
 * The top of every page under /_debug: the way back to the list, and the title.
 * It also keeps the page out of search engines.
 */
export function DebugPageHeader({ title }: { title: string }) {
  return (
    <div className="flex flex-col gap-1">
      <meta name="robots" content="noindex" />
      <Link
        to={paths.debug}
        className="self-start text-sm text-subtle underline underline-offset-4 hover:text-foreground"
      >
        All debug pages
      </Link>
      <h2 className="text-2xl font-bold tracking-tight text-heading">
        {title}
      </h2>
    </div>
  );
}
