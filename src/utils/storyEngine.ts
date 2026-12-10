import type { Story, StoryTag, UserProfile, VibePreference } from '../types/story';

export const DEFAULT_NAME = 'the little fox';
export const DEFAULT_FAVORITE_THING = 'a cozy lantern';

export const ALL_TAGS: readonly StoryTag[] = [
  'Courage',
  'Sleepy Time',
  'Kindness',
  'Silly',
  'Adventure',
] as const;

export const ALL_VIBES: readonly VibePreference[] = [
  'Silly & Fun',
  'Gentle & Calm',
  'Adventurous',
] as const;

function capitalizeFirst(value: string): string {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/**
 * Pure client-side string substitution for {{name}} and {{favoriteThing}}.
 * Automatically capitalizes lowercase defaults like "the little fox" when
 * they appear at the beginning of a sentence.
 */
export function personalizeText(
  template: string,
  profile: UserProfile | null | undefined,
): string {
  const rawName = profile?.name?.trim() || DEFAULT_NAME;
  const rawThing = profile?.favoriteThing?.trim() || DEFAULT_FAVORITE_THING;

  return template.replace(/\{\{(name|favoriteThing)\}\}/g, (match, key, offset, full) => {
    const value = key === 'name' ? rawName : rawThing;
    const before = full.slice(0, offset);
    const startsSentence =
      offset === 0 ||
      /(?:[.!?]\s*|["“]\s*|\n\s*)$/.test(before);

    return startsSentence ? capitalizeFirst(value) : value;
  });
}

export function filterStories(
  stories: readonly Story[],
  tag: StoryTag | 'All',
): Story[] {
  if (tag === 'All') {
    return [...stories];
  }
  return stories.filter((story) => story.tags.includes(tag));
}

export function getStoryWeightForVibe(
  story: Story,
  vibe: VibePreference | null | undefined,
): number {
  if (!vibe) return 1;
  if (story.vibes.includes(vibe)) return 5;

  if (vibe === 'Gentle & Calm' && story.tags.includes('Sleepy Time')) return 3;
  if (vibe === 'Silly & Fun' && story.tags.includes('Silly')) return 3;
  if (
    vibe === 'Adventurous' &&
    (story.tags.includes('Adventure') || story.tags.includes('Courage'))
  ) {
    return 3;
  }
  return 1;
}

/**
 * Picks a random story weighted toward the parent's chosen vibe if set.
 * Avoids repeating the currently open story when multiple options exist.
 */
export function pickSurpriseStory(
  stories: readonly Story[],
  vibe: VibePreference | null | undefined,
  excludeId?: string,
  rng: () => number = Math.random,
): Story {
  const pool =
    excludeId && stories.length > 1
      ? stories.filter((s) => s.id !== excludeId)
      : [...stories];

  const weights = pool.map((story) => getStoryWeightForVibe(story, vibe));
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);

  let threshold = rng() * totalWeight;
  for (let i = 0; i < pool.length; i++) {
    threshold -= weights[i];
    if (threshold <= 0) {
      return pool[i];
    }
  }

  return pool[pool.length - 1];
}

export function sanitizeProfile(input: Partial<UserProfile>): UserProfile {
  return {
    name: (input.name ?? '').trim().slice(0, 32),
    favoriteThing: (input.favoriteThing ?? '').trim().slice(0, 40),
    vibe: input.vibe ?? null,
  };
}
