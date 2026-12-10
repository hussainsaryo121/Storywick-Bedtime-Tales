import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Heart,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import type { Story, ThemeMode, UserProfile } from '../types/story';
import { personalizeText } from '../utils/storyEngine';
import { StoryIllustration } from './StoryIllustration';

interface StoryViewerProps {
  story: Story;
  pageIndex: number;
  profile: UserProfile;
  isFavorite: boolean;
  theme: ThemeMode;
  onChangePage: (newIndex: number) => void;
  onToggleFavorite: (storyId: string) => void;
  onToggleTheme: () => void;
  onBackToLibrary: () => void;
  onSurpriseMe: () => void;
}

export const StoryViewer: React.FC<StoryViewerProps> = ({
  story,
  pageIndex,
  profile,
  isFavorite,
  theme,
  onChangePage,
  onToggleFavorite,
  onToggleTheme,
  onBackToLibrary,
  onSurpriseMe,
}) => {
  const totalPages = story.pages.length;
  const safeIndex = Math.max(0, Math.min(pageIndex, totalPages - 1));
  const currentPage = story.pages[safeIndex];
  const isFirstPage = safeIndex === 0;
  const isLastPage = safeIndex === totalPages - 1;

  const renderedText = personalizeText(currentPage.text, profile);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' && !isLastPage) {
        onChangePage(safeIndex + 1);
      } else if (event.key === 'ArrowLeft' && !isFirstPage) {
        onChangePage(safeIndex - 1);
      } else if (event.key === 'Escape') {
        onBackToLibrary();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [safeIndex, isFirstPage, isLastPage, onChangePage, onBackToLibrary]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Reader Utility Header */}
      <header className="border-b border-[#e3dacb] dark:border-[#251f1a] bg-[#f6f1e7]/95 dark:bg-[#12100e]/95 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToLibrary}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5d5144] dark:text-[#bfb2a1] hover:text-[#241e18] dark:hover:text-[#f5ede0] whitespace-nowrap shrink-0 py-2 pr-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52] rounded"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to Library</span>
          </button>

          <p className="hidden sm:block text-sm font-medium text-[#5d5144] dark:text-[#b4a796] truncate max-w-xs text-center">
            {story.title}
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(story.id)}
              aria-pressed={isFavorite}
              aria-label={
                isFavorite
                  ? `Remove ${story.title} from Favorites`
                  : `Save ${story.title} to Favorites`
              }
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52] ${
                isFavorite
                  ? 'border-[#9e5324] bg-[#9e5324] text-[#fbf8f2] dark:border-[#d99b52] dark:bg-[#d99b52] dark:text-[#18120c]'
                  : 'border-[#ded4c4] dark:border-[#2e2620] bg-[#fbf8f2] dark:bg-[#1b1714] text-[#5d5144] dark:text-[#c9bcaa] hover:text-[#241e18] dark:hover:text-[#f5ede0]'
              }`}
            >
              <Heart
                className={`w-4 h-4 shrink-0 ${isFavorite ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">{isFavorite ? 'Saved' : 'Favorite'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'night' ? 'Switch to light mode' : 'Switch to night mode'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium border border-[#ded4c4] dark:border-[#2e2620] bg-[#fbf8f2] dark:bg-[#1b1714] text-[#5d5144] dark:text-[#c9bcaa] hover:text-[#241e18] dark:hover:text-[#f5ede0] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52]"
            >
              {theme === 'night' ? (
                <>
                  <Sun className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Night</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Single-Page Story Canvas */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-7 flex flex-col justify-between">
        <article aria-label={`${story.title}, page ${safeIndex + 1} of ${totalPages}`}>
          {/* Page Header */}
          <div className="mb-4 text-center">
            <p className="text-xs tracking-widest uppercase text-[#7a6b5b] dark:text-[#9c8e7d] tabular-nums mb-1">
              Page {safeIndex + 1} of {totalPages}
              <span aria-hidden="true"> · </span>
              {story.tags.join(' · ')}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-medium text-[#241e18] dark:text-[#f3eadc] text-balance">
              {story.title}
            </h1>
          </div>

          {/* Illustration on Top */}
          <figure className="mb-5">
            <div className="w-full max-w-2xl mx-auto aspect-[16/9] max-h-[340px] rounded-2xl overflow-hidden border border-[#ded4c4] dark:border-[#2c251f] bg-[#161412]">
              <StoryIllustration
                story={story}
                pageIndex={safeIndex}
                skyMood={currentPage.skyMood}
                accentProp={currentPage.accentProp}
                variant="page"
                className="w-full h-full"
              />
            </div>
            <figcaption className="mt-2 text-center text-xs font-story italic text-[#6e6051] dark:text-[#9a8c7b]">
              {currentPage.sceneCaption}
            </figcaption>
          </figure>

          {/* Large Readable Story Text Below */}
          <div className="max-w-prose mx-auto px-1 sm:px-4">
            <p
              data-testid="story-page-text"
              className="font-story text-xl sm:text-2xl leading-[1.7] text-[#241e18] dark:text-[#ebe1d3] tracking-[0.005em]"
            >
              {renderedText}
            </p>
          </div>
        </article>

        {/* Bottom Navigation: Arrows + Page Dots */}
        <nav
          aria-label="Story page navigation"
          className="mt-6 pt-5 border-t border-[#e3dacb] dark:border-[#251f1a]"
        >
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onChangePage(safeIndex - 1)}
              disabled={isFirstPage}
              aria-label="Previous page"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-[#ded4c4] dark:border-[#2e2620] bg-[#fbf8f2] dark:bg-[#1b1714] text-[#241e18] dark:text-[#ebe1d3] disabled:opacity-35 disabled:cursor-not-allowed hover:border-[#bba992] dark:hover:border-[#4b3f35] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52]"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Previous</span>
            </button>

            {/* Page-Dot Indicator */}
            <div
              className="flex items-center gap-1"
              role="group"
              aria-label="Page indicators"
            >
              {story.pages.map((page, index) => {
                const active = index === safeIndex;
                return (
                  <button
                    key={page.pageNumber}
                    type="button"
                    onClick={() => onChangePage(index)}
                    aria-label={`Go to page ${index + 1} of ${totalPages}`}
                    aria-current={active ? 'step' : undefined}
                    className="p-2 flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52]"
                  >
                    <span
                      className={`block rounded-full transition-all duration-200 ${
                        active
                          ? 'w-6 h-2.5 bg-[#9e5324] dark:bg-[#d99b52]'
                          : 'w-2.5 h-2.5 bg-[#cfc3b1] dark:bg-[#3f362e] hover:bg-[#a99a85] dark:hover:bg-[#5e5145]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {!isLastPage ? (
              <button
                type="button"
                onClick={() => onChangePage(safeIndex + 1)}
                aria-label="Next page"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#9e5324] text-[#fbf8f2] hover:bg-[#87451c] dark:bg-[#d99b52] dark:text-[#18120c] dark:hover:bg-[#e5aa62] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52]"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onBackToLibrary}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#9e5324] text-[#fbf8f2] hover:bg-[#87451c] dark:bg-[#d99b52] dark:text-[#18120c] dark:hover:bg-[#e5aa62] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52]"
              >
                <span>Finish Story</span>
              </button>
            )}
          </div>

          {isLastPage && (
            <div className="mt-6 pt-5 border-t border-[#e3dacb]/70 dark:border-[#251f1a]/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#695d50] dark:text-[#a89b8c]">
              <span>Sweet dreams. Ready for another tale?</span>
              <button
                type="button"
                onClick={onSurpriseMe}
                className="inline-flex items-center gap-1.5 font-medium text-[#9e5324] dark:text-[#d99b52] hover:underline underline-offset-4"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Pick another story</span>
              </button>
            </div>
          )}
        </nav>
      </main>
    </div>
  );
};
