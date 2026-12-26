import "@testing-library/jest-dom/vitest";
import "@/i18n";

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
