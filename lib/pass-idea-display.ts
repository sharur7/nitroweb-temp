/** Human-friendly pass idea titles (no em dashes). Used for API + seed display. */

function capitalize(s: string): string {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function rephraseFromParts(platform: string, description: string, seed: number): string {
  const p = platform.trim();
  const d = description.trim().replace(/\s+/g, ' ');
  const hooks = [
    `Pull up ${d} from ${p} in seconds`,
    `Let your team handle ${d} inside ${p}`,
    `Build a copilot for ${d} on ${p}`,
    `Let support access ${d} right in ${p}`,
    `Ship an AI helper for ${d} in ${p}`,
  ];
  return capitalize(hooks[seed % hooks.length]!);
}

/** Turn legacy "Platform — description" strings into display copy. */
export function displayPassIdeaTitle(raw: string, seed = 0): string {
  const text = raw.trim().replace(/\s*[—–]\s*/g, ' — ').trim();
  if (!text) return text;

  const dashSplit = text.split(/\s+[—–]\s+/);
  if (dashSplit.length >= 2) {
    const platform = dashSplit[0]!.trim();
    const description = dashSplit.slice(1).join(', ').trim();
    return rephraseFromParts(platform, description, seed);
  }

  return text.replace(/[—–]/g, ', ');
}

export function displayPassIdeaDescription(raw: string): string {
  return raw.replace(/[—–]/g, ', ').trim();
}
