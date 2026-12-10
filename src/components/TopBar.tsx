import React from 'react';
import { Sparkles } from 'lucide-react';

export type AppScreen = 'setup' | 'library' | 'favorites' | 'viewer';

interface TopBarProps {
  activeScreen: AppScreen;
  favoritesCount: number;
  onNavigate: (screen: 'library' | 'favorites' | 'setup') => void;
  onSurpriseMe: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeScreen,
  favoritesCount,
  onNavigate,
  onSurpriseMe,
}) => {
  return (
    <header className="border-b border-[#e3dacb] dark:border-[#2a231d] bg-[#f6f1e7]/95 dark:bg-[#12100e]/95 backdrop-blur-sm sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('library')}
          className="font-display text-lg sm:text-2xl font-semibold tracking-tight text-[#241e18] dark:text-[#efe6d8] whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52] rounded"
        >
          Storywick
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav aria-label="Main navigation" className="flex items-center gap-3 sm:gap-7 text-xs sm:text-sm font-medium min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('library')}
            aria-current={activeScreen === 'library' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52] ${
              activeScreen === 'library'
                ? 'border-[#9e5324] text-[#241e18] dark:border-[#d99b52] dark:text-[#f5ede0]'
                : 'border-transparent text-[#695d50] hover:text-[#241e18] dark:text-[#a89b8c] dark:hover:text-[#efe6d8]'
            }`}
          >
            Library
          </button>

          <button
            type="button"
            onClick={() => onNavigate('favorites')}
            aria-current={activeScreen === 'favorites' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52] ${
              activeScreen === 'favorites'
                ? 'border-[#9e5324] text-[#241e18] dark:border-[#d99b52] dark:text-[#f5ede0]'
                : 'border-transparent text-[#695d50] hover:text-[#241e18] dark:text-[#a89b8c] dark:hover:text-[#efe6d8]'
            }`}
          >
            <span className="sm:hidden">Favorites{favoritesCount > 0 ? ` (${favoritesCount})` : ''}</span>
            <span className="hidden sm:inline">My Favorites{favoritesCount > 0 ? ` (${favoritesCount})` : ''}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('setup')}
            aria-current={activeScreen === 'setup' ? 'page' : undefined}
            className={`hidden sm:inline-block whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52] ${
              activeScreen === 'setup'
                ? 'border-[#9e5324] text-[#241e18] dark:border-[#d99b52] dark:text-[#f5ede0]'
                : 'border-transparent text-[#695d50] hover:text-[#241e18] dark:text-[#a89b8c] dark:hover:text-[#efe6d8]'
            }`}
          >
            Personalize
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onSurpriseMe}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 bg-[#9e5324] text-[#fbf8f2] hover:bg-[#87451c] dark:bg-[#d99b52] dark:text-[#18120c] dark:hover:bg-[#e5aa62] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52]"
          >
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
            <span>Surprise Me</span>
          </button>
        </div>
      </div>
    </header>
  );
};
