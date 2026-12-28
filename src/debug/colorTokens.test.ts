import css from "@/index.css?raw";
import { COLOR_TOKENS } from "./colorTokens";

test("/_debug/colors shows every color that has a Tailwind class", () => {
  const classColors = [...css.matchAll(/--color-([\w-]+): var\(/g)].map(
    ([, name]) => name,
  );

  expect(classColors).not.toHaveLength(0);
  expect(COLOR_TOKENS.map(({ name }) => name)).toEqual(
    expect.arrayContaining(classColors),
  );
});
