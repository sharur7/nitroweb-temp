export interface IdeaTitleSegment {
  text: string;
  highlight: boolean;
}

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'for',
  'in',
  'on',
  'at',
  'to',
  'from',
  'and',
  'or',
  'your',
  'let',
  'up',
  'with',
  'right',
  'by',
  'of',
  'is',
  'it',
  'as',
  'inside',
  'ship',
  'pull',
  'build',
  'handle',
  'access',
  'team',
  'seconds',
  'helper',
  'live',
]);

function hashSeed(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash + seed.charCodeAt(i) * (i + 3)) % 10007;
  }
  return hash;
}

function cleanWord(word: string): string {
  return word.replace(/[^a-zA-Z0-9]/g, '');
}

/** Split an idea title into segments with 1–2 emphasis words for display. */
export function splitIdeaTitleWithHighlights(title: string, seed: string): IdeaTitleSegment[] {
  const tokens = title.match(/\S+\s*/g) ?? [title];
  if (!tokens.length) return [{ text: title, highlight: false }];

  const candidates = tokens
    .map((token, index) => {
      const bare = cleanWord(token);
      return {
        index,
        token,
        bare,
        len: bare.length,
        lower: bare.toLowerCase(),
      };
    })
    .filter(({ bare, len, lower }) => len >= 4 && !STOP_WORDS.has(lower));

  const highlightIndices = new Set<number>();
  const pool = [...candidates];
  let hash = hashSeed(seed || title);

  const targetCount = pool.length >= 2 && hash % 3 !== 0 ? 2 : 1;

  for (let n = 0; n < targetCount && pool.length > 0; n++) {
    const pick = hash % pool.length;
    highlightIndices.add(pool[pick]!.index);
    pool.splice(pick, 1);
    hash = Math.floor(hash / 5) + 17;
  }

  if (highlightIndices.size === 0) {
    let best = 0;
    for (let i = 1; i < tokens.length; i++) {
      if (cleanWord(tokens[i]!).length > cleanWord(tokens[best]!).length) best = i;
    }
    highlightIndices.add(best);
  }

  return tokens.map((token, index) => ({
    text: token,
    highlight: highlightIndices.has(index),
  }));
}
