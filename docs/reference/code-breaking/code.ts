export type Feedback = { black: number; white: number };

/*
 * Mastermind scoring, for codes of any kind of piece.
 * Black = right piece, right place.
 * White = right piece, wrong place. Counted as the overlap between the two
 * codes minus the blacks, so repeated pieces are never counted twice.
 */
export function scoreGuess<Piece>(
  secret: readonly Piece[],
  guess: readonly Piece[],
): Feedback {
  let black = 0;
  const secretCounts = new Map<Piece, number>();
  const guessCounts = new Map<Piece, number>();

  for (const [index, piece] of secret.entries()) {
    if (guess[index] === piece) black++;

    secretCounts.set(piece, (secretCounts.get(piece) ?? 0) + 1);
  }
  for (const piece of guess) {
    guessCounts.set(piece, (guessCounts.get(piece) ?? 0) + 1);
  }

  let overlap = 0;
  for (const [piece, count] of guessCounts) {
    overlap += Math.min(count, secretCounts.get(piece) ?? 0);
  }

  return { black, white: overlap - black };
}

/* A checked row: the pieces played and the feedback they earned. */
export type ScoredRow<Piece> = Feedback & { pieces: readonly Piece[] };

export type CodeRules<Piece> = {
  palette: readonly Piece[];
  length: number;
  allowRepeats: boolean;
};

/*
 * Every code the rules allow that scores exactly like each past guess, so the
 * secret is always among them. For solver tests: guessing the first one each
 * time plays a sensible game. Tries every code, so keep palette ** length
 * small (8 ** 5 = 32,768 is fine).
 */
export function consistentCodes<Piece>(
  { palette, length, allowRepeats }: CodeRules<Piece>,
  rows: readonly ScoredRow<Piece>[],
): Piece[][] {
  const total = palette.length ** length;
  const codes: Piece[][] = [];

  for (let number = 0; number < total; number++) {
    // Read `number` in base `palette.length`, one digit per place.
    const code: Piece[] = [];
    let rest = number;
    for (let place = 0; place < length; place++) {
      code.push(palette[rest % palette.length]);
      rest = Math.floor(rest / palette.length);
    }
    if (!allowRepeats && new Set(code).size < length) continue;

    const isConsistent = rows.every((row) => {
      const { black, white } = scoreGuess(code, row.pieces);

      return black === row.black && white === row.white;
    });
    if (isConsistent) codes.push(code);
  }

  return codes;
}
