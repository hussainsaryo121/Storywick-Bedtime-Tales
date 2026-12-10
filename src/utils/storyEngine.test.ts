import test from 'node:test';
import assert from 'node:assert/strict';
import { STORIES } from '../data/stories';
import {
  ALL_TAGS,
  DEFAULT_FAVORITE_THING,
  DEFAULT_NAME,
  filterStories,
  getStoryWeightForVibe,
  personalizeText,
  pickSurpriseStory,
  sanitizeProfile,
} from './storyEngine';

test('personalizeText substitutes custom name and favoriteThing', () => {
  const result = personalizeText(
    '{{name}} held {{favoriteThing}} tightly before sleep.',
    { name: 'Maya', favoriteThing: 'red panda', vibe: 'Gentle & Calm' },
  );
  assert.equal(result, 'Maya held red panda tightly before sleep.');
});

test('personalizeText uses defaults and capitalizes "the little fox" at sentence start', () => {
  const result = personalizeText(
    '{{name}} walked softly. Then {{name}} looked at {{favoriteThing}}.',
    { name: '', favoriteThing: '', vibe: null },
  );
  assert.equal(
    result,
    `The little fox walked softly. Then ${DEFAULT_NAME} looked at ${DEFAULT_FAVORITE_THING}.`,
  );
});

test('personalizeText capitalizes lowercase child nickname at sentence start', () => {
  const result = personalizeText(
    '{{name}} smiled at the moon.',
    { name: 'leo', favoriteThing: 'blue whale', vibe: 'Adventurous' },
  );
  assert.equal(result, 'Leo smiled at the moon.');
});

test('filterStories filters accurately by tag and returns all for All', () => {
  const all = filterStories(STORIES, 'All');
  assert.equal(all.length, 14);

  for (const tag of ALL_TAGS) {
    const filtered = filterStories(STORIES, tag);
    assert.ok(filtered.length >= 4, `Expected at least 4 stories for tag ${tag}`);
    for (const story of filtered) {
      assert.ok(story.tags.includes(tag));
    }
  }
});

test('pickSurpriseStory weights stories toward chosen vibe', () => {
  const gentleCounts = new Map<string, number>();
  const totalDraws = 500;
  let seed = 42;
  const deterministicRng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < totalDraws; i++) {
    const picked = pickSurpriseStory(STORIES, 'Gentle & Calm', undefined, deterministicRng);
    gentleCounts.set(picked.id, (gentleCounts.get(picked.id) ?? 0) + 1);
  }

  let matchingVibeHits = 0;
  let nonMatchingHits = 0;
  for (const story of STORIES) {
    const count = gentleCounts.get(story.id) ?? 0;
    if (getStoryWeightForVibe(story, 'Gentle & Calm') > 1) {
      matchingVibeHits += count;
    } else {
      nonMatchingHits += count;
    }
  }

  assert.ok(
    matchingVibeHits > nonMatchingHits * 3,
    `Expected weighted Gentle & Calm stories (${matchingVibeHits}) to significantly outnumber non-matching (${nonMatchingHits})`,
  );
});

test('pickSurpriseStory avoids repeating excluded story id when possible', () => {
  const excluded = STORIES[0].id;
  for (let i = 0; i < 30; i++) {
    const picked = pickSurpriseStory(STORIES, 'Silly & Fun', excluded, () => i / 30);
    assert.notEqual(picked.id, excluded);
  }
});

test('sanitizeProfile trims and bounds input strings', () => {
  const cleaned = sanitizeProfile({
    name: '   Aria   ',
    favoriteThing: '   starry blanket   ',
    vibe: 'Silly & Fun',
  });
  assert.deepEqual(cleaned, {
    name: 'Aria',
    favoriteThing: 'starry blanket',
    vibe: 'Silly & Fun',
  });
});

test('all 14 static stories meet length, tag, page count, and personalization requirements', () => {
  assert.equal(STORIES.length, 14);
  const seenIds = new Set<string>();

  for (const story of STORIES) {
    assert.ok(!seenIds.has(story.id), `Duplicate story id: ${story.id}`);
    seenIds.add(story.id);

    assert.ok(story.pages.length >= 4 && story.pages.length <= 6, `${story.id} page count out of 4-6 range`);

    if (story.length === 'Short') assert.equal(story.pages.length, 4);
    if (story.length === 'Medium') assert.equal(story.pages.length, 5);
    if (story.length === 'Long') assert.equal(story.pages.length, 6);

    assert.ok(story.tags.length >= 1, `${story.id} missing tags`);
    for (const tag of story.tags) {
      assert.ok(ALL_TAGS.includes(tag), `${story.id} has invalid tag ${tag}`);
    }

    const combinedText = story.pages.map((p) => p.text).join(' ');
    assert.ok(combinedText.includes('{{name}}'), `${story.id} missing {{name}} token`);
    assert.ok(combinedText.includes('{{favoriteThing}}'), `${story.id} missing {{favoriteThing}} token`);
  }
});
