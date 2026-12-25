import { describe, expect, it } from "vitest";
import { consistentCodes, scoreGuess } from "./code";

describe("scoreGuess", () => {
  it.each([
    ["RGBY", "RGBY", 4, 0],
    ["RGBY", "YBGR", 0, 4],
    ["RGBY", "POPO", 0, 0],
    ["RRGB", "RRRR", 2, 0],
    ["RRGB", "GRRY", 1, 2],
    ["RGBY", "RRRR", 1, 0],
    ["RRBB", "BBRR", 0, 4],
    ["RGGB", "GGRR", 1, 2],
  ])(
    "secret %s, guess %s → %i black %i white",
    (secret, guess, black, white) => {
      expect(scoreGuess([...secret], [...guess])).toEqual({ black, white });
    },
  );
});

describe("consistentCodes", () => {
  it("allows every code before the first guess", () => {
    const palette = [..."RGBYPO"];

    expect(
      consistentCodes({ palette, length: 4, allowRepeats: true }, []),
    ).toHaveLength(6 ** 4);
    expect(
      consistentCodes({ palette, length: 4, allowRepeats: false }, []),
    ).toHaveLength(6 * 5 * 4 * 3);
  });

  it("drops the guessed pieces after a miss", () => {
    const codes = consistentCodes(
      { palette: [..."RGB"], length: 2, allowRepeats: true },
      [{ pieces: ["R", "R"], black: 0, white: 0 }],
    );

    expect(codes.map((code) => code.join("")).toSorted()).toEqual([
      "BB",
      "BG",
      "GB",
      "GG",
    ]);
  });
});
