import "@testing-library/jest-dom/vitest";
import "@/i18n";
import { configure } from "@testing-library/react";

/*
 * How long `findBy…` and `waitFor` keep looking. The usual second is too short
 * when a page's code loads on a busy computer. A passing test never waits it out.
 */
configure({ asyncUtilTimeout: 15_000 });

class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

vi.stubGlobal("IntersectionObserver", NoopObserver);
vi.stubGlobal("ResizeObserver", NoopObserver);

/* jsdom has no matchMedia. No query matches, so motion isn't reduced. */
vi.stubGlobal("matchMedia", (media: string) => ({
  matches: false,
  media,
  addEventListener() {},
  removeEventListener() {},
}));

/* Reject any network call from tests so stray fetches surface loudly instead of hitting the wire. */
vi.stubGlobal("fetch", (input: RequestInfo | URL) => {
  const url = typeof input === "string" ? input : input.toString();

  return Promise.reject(new Error(`Unmocked fetch: ${url}`));
});
