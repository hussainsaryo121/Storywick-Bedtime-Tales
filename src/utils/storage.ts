import type { ThemeMode, UserProfile } from '../types/story';
import { sanitizeProfile } from './storyEngine';

const KEYS = {
  profile: 'storywick_profile_v1',
  favorites: 'storywick_favorites_v1',
  theme: 'storywick_theme_v1',
  onboarded: 'storywick_onboarded_v1',
} as const;

const DEFAULT_PROFILE: UserProfile = {
  name: '',
  favoriteThing: '',
  vibe: null,
};

function safeGetItem(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function loadProfile(): UserProfile {
  const raw = safeGetItem(KEYS.profile);
  if (!raw) return DEFAULT_PROFILE;
  try {
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    return sanitizeProfile(parsed);
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: UserProfile): void {
  safeSetItem(KEYS.profile, JSON.stringify(sanitizeProfile(profile)));
}

export function loadFavorites(): string[] {
  const raw = safeGetItem(KEYS.favorites);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

export function saveFavorites(ids: string[]): void {
  safeSetItem(KEYS.favorites, JSON.stringify(ids));
}

export function loadTheme(): ThemeMode {
  const raw = safeGetItem(KEYS.theme);
  return raw === 'light' ? 'light' : 'night';
}

export function saveTheme(theme: ThemeMode): void {
  safeSetItem(KEYS.theme, theme);
}

export function loadHasOnboarded(): boolean {
  return safeGetItem(KEYS.onboarded) === 'true';
}

export function saveHasOnboarded(value: boolean): void {
  safeSetItem(KEYS.onboarded, value ? 'true' : 'false');
}
