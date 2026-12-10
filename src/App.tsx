import { useEffect, useMemo, useState } from 'react';
import { STORIES } from './data/stories';
import type { StoryTag, ThemeMode, UserProfile } from './types/story';
import { filterStories, pickSurpriseStory } from './utils/storyEngine';
import {
  loadFavorites,
  loadHasOnboarded,
  loadProfile,
  loadTheme,
  saveFavorites,
  saveHasOnboarded,
  saveProfile,
  saveTheme,
} from './utils/storage';
import { TopBar, type AppScreen } from './components/TopBar';
import { SetupScreen } from './components/SetupScreen';
import { LibraryView } from './components/LibraryView';
import { StoryViewer } from './components/StoryViewer';

function getInitialScreen(): AppScreen {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return 'library';
    }
  }
  return loadHasOnboarded() ? 'library' : 'setup';
}

export default function App() {
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [screen, setScreen] = useState<AppScreen>(() => getInitialScreen());
  const [selectedTag, setSelectedTag] = useState<StoryTag | 'All'>('All');
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);
  const [activePageIndex, setActivePageIndex] = useState<number>(0);

  // Sync Tailwind dark class on <html> so default night mode and light mode toggle seamlessly
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'night') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'night' ? 'light' : 'night'));
  };

  const handleSaveSetup = (nextProfile: UserProfile) => {
    setProfile(nextProfile);
    saveProfile(nextProfile);
    saveHasOnboarded(true);
    setScreen('library');
  };

  const handleSkipSetup = () => {
    saveHasOnboarded(true);
    setScreen('library');
  };

  const handleToggleFavorite = (storyId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(storyId);
      const next = exists
        ? prev.filter((id) => id !== storyId)
        : [...prev, storyId];
      saveFavorites(next);
      return next;
    });
  };

  const handleOpenStory = (storyId: string) => {
    setActiveStoryId(storyId);
    setActivePageIndex(0);
    setScreen('viewer');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSurpriseMe = () => {
    const picked = pickSurpriseStory(
      STORIES,
      profile.vibe,
      activeStoryId ?? undefined,
    );
    handleOpenStory(picked.id);
  };

  const filteredLibraryStories = useMemo(
    () => filterStories(STORIES, selectedTag),
    [selectedTag],
  );

  const favoriteStories = useMemo(
    () => STORIES.filter((story) => favorites.includes(story.id)),
    [favorites],
  );

  const activeStory = useMemo(
    () => STORIES.find((s) => s.id === activeStoryId) ?? null,
    [activeStoryId],
  );

  return (
    <div className="min-h-screen bg-[#f6f1e7] text-[#241e18] dark:bg-[#12100e] dark:text-[#e9dfd1] transition-colors duration-200">
      {screen === 'setup' && (
        <SetupScreen
          initialProfile={profile}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onSave={handleSaveSetup}
          onSkip={handleSkipSetup}
        />
      )}

      {(screen === 'library' || screen === 'favorites') && (
        <>
          <TopBar
            activeScreen={screen}
            favoritesCount={favorites.length}
            onNavigate={(target) => setScreen(target)}
            onSurpriseMe={handleSurpriseMe}
          />
          <LibraryView
            mode={screen}
            stories={screen === 'favorites' ? favoriteStories : filteredLibraryStories}
            favorites={favorites}
            selectedTag={selectedTag}
            profile={profile}
            theme={theme}
            onSelectTag={setSelectedTag}
            onToggleFavorite={handleToggleFavorite}
            onOpenStory={handleOpenStory}
            onToggleTheme={handleToggleTheme}
            onOpenSetup={() => setScreen('setup')}
            onBrowseLibrary={() => setScreen('library')}
            onSurpriseMe={handleSurpriseMe}
          />
        </>
      )}

      {screen === 'viewer' && activeStory && (
        <StoryViewer
          story={activeStory}
          pageIndex={activePageIndex}
          profile={profile}
          isFavorite={favorites.includes(activeStory.id)}
          theme={theme}
          onChangePage={setActivePageIndex}
          onToggleFavorite={handleToggleFavorite}
          onToggleTheme={handleToggleTheme}
          onBackToLibrary={() => setScreen('library')}
          onSurpriseMe={handleSurpriseMe}
        />
      )}
    </div>
  );
}
