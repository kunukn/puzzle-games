/* Pages of the level map; the levels climb straight through them (0014). */
const CHAPTER_LENGTH = 10;

export function chapterCountOf(levelCount: number): number {
  return Math.ceil(levelCount / CHAPTER_LENGTH);
}

export function chapterOf(level: number): number {
  return Math.floor(level / CHAPTER_LENGTH);
}

/* The levels of a chapter, in order. */
export function levelsOf(chapter: number, levelCount: number): number[] {
  const first = chapter * CHAPTER_LENGTH;
  const length = Math.min(CHAPTER_LENGTH, levelCount - first);

  return Array.from({ length }, (_, index) => first + index);
}
