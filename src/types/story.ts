export type StoryTag =
  | 'Courage'
  | 'Sleepy Time'
  | 'Kindness'
  | 'Silly'
  | 'Adventure';

export type StoryLength = 'Short' | 'Medium' | 'Long';

export type VibePreference =
  | 'Silly & Fun'
  | 'Gentle & Calm'
  | 'Adventurous';

export type ThemeMode = 'night' | 'light';

export type SceneMotif =
  | 'lantern-fox'
  | 'sleepy-cloud'
  | 'teacup-dragon'
  | 'star-whale'
  | 'blanket-fort'
  | 'clockwork-owl'
  | 'paper-boat'
  | 'firefly-jar'
  | 'dandelion-bear'
  | 'moon-bakery'
  | 'whispering-train'
  | 'umbrella-hedgehog'
  | 'pebble-lighthouse'
  | 'pajama-octopus';

export type SkyMood = 'dusk' | 'twilight' | 'midnight' | 'starlight' | 'dream';

export interface StoryPage {
  pageNumber: number;
  text: string;
  skyMood: SkyMood;
  sceneCaption: string;
  accentProp: 'moon' | 'stars' | 'lantern' | 'cloud' | 'waves' | 'spark';
}

export interface Story {
  id: string;
  title: string;
  subtitle: string;
  length: StoryLength;
  tags: StoryTag[];
  vibes: VibePreference[];
  motif: SceneMotif;
  palette: {
    skyTop: string;
    skyBottom: string;
    glow: string;
    foreground: string;
    accent: string;
  };
  pages: StoryPage[];
}

export interface UserProfile {
  name: string;
  favoriteThing: string;
  vibe: VibePreference | null;
}
