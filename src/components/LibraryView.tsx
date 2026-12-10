import React from 'react';
import { BookOpen, Heart, Moon, Sparkles, Sun } from 'lucide-react';
import type { Story, StoryTag, ThemeMode, UserProfile } from '../types/story';
import { ALL_TAGS, personalizeText } from '../utils/storyEngine';
import { StoryIllustration } from './StoryIllustration';

interface LibraryViewProps {
  mode: 'library' | 'favorites';
  stories: Story[];
  favorites: string[];
  selectedTag: StoryTag | 'All';
  profile: UserProfile;
  theme: ThemeMode;
  onSelectTag: (tag: StoryTag | 'All') => void;
  onToggleFavorite: (storyId: string) => void;
  onOpenStory: (storyId: string) => void;
  onToggleTheme: () => void;
  onOpenSetup: () => void;
  onBrowseLibrary: () => void;
  onSurpriseMe: () => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  mode,
  stories,
  favorites,
  selectedTag,
  profile,
  theme,
  onSelectTag,
  onToggleFavorite,
  onOpenStory,
  onToggleTheme,
  onOpenSetup,
  onBrowseLibrary,
  onSurpriseMe,
}) => {
  const hasPersonalization = Boolean(
    profile.name.trim() || profile.favoriteThing.trim() || profile.vibe,
  );

  const filterOptions: Array<StoryTag | 'All'> = ['All', ...ALL_TAGS];

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Editorial Intro Header */}
      <section className="mb-8 sm:mb-10 pb-6 border-b border-[#e3dacb] dark:border-[#2a231d] flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs tracking-widest uppercase text-[#7a6b5b] dark:text-[#9c8e7d] mb-2">
            {mode === 'favorites' ? 'Saved Bedtime Collection' : 'Offline Bedtime Library · Ages 2–9'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#241e18] dark:text-[#f3eadc] text-balance">
            {mode === 'favorites'
              ? 'My Favorite Stories'
              : profile.name.trim()
                ? `Quiet tales for ${profile.name.trim()}`
                : 'Quiet tales for sleepy eyes'}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#5d5144] dark:text-[#b4a796]">
            {mode === 'favorites'
              ? 'Stories you have tucked aside for easy bedtime reading.'
              : hasPersonalization
                ? `Personalized on this device${profile.favoriteThing.trim() ? ` with ${profile.favoriteThing.trim()}` : ''}${profile.vibe ? ` · ${profile.vibe} vibe` : ''}.`
                : 'Pick a tale below, filter by mood, or tap Surprise Me for a bedtime pick.'}
            {' '}
            <button
              type="button"
              onClick={onOpenSetup}
              className="underline underline-offset-4 text-[#9e5324] dark:text-[#d99b52] hover:opacity-80 font-medium"
            >
              {hasPersonalization ? 'Edit personalization' : 'Personalize story names'}
            </button>
          </p>
        </div>

        {/* Theme & Quick Utility Controls */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'night' ? 'Switch to light mode' : 'Switch to night mode'}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 border border-[#ded4c4] dark:border-[#2e2620] bg-[#fbf8f2] dark:bg-[#1b1714] text-[#4c4237] dark:text-[#d8ccb9] hover:border-[#bba992] dark:hover:border-[#4b3f35] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52]"
          >
            {theme === 'night' ? (
              <>
                <Sun className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Night Mode</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Filter Bar (shown in main library) */}
      {mode === 'library' && (
        <section aria-label="Filter stories by tag" className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl border border-[#e3dacb] dark:border-[#2a231d] bg-[#efe9dd] dark:bg-[#181411]">
            {filterOptions.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onSelectTag(tag)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52] ${
                    active
                      ? 'bg-[#fbf8f2] text-[#241e18] shadow-xs dark:bg-[#2a231d] dark:text-[#f5ede0]'
                      : 'text-[#695d50] hover:text-[#241e18] dark:text-[#a89b8c] dark:hover:text-[#efe6d8]'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm text-[#695d50] dark:text-[#9c8e7d] tabular-nums">
            Showing {stories.length} {stories.length === 1 ? 'story' : 'stories'}
          </p>
        </section>
      )}

      {/* Empty State */}
      {stories.length === 0 ? (
        <section className="rounded-2xl border border-[#e3dacb] dark:border-[#2a231d] bg-[#fbf8f2] dark:bg-[#1b1714] px-6 py-16 text-center max-w-lg mx-auto my-8">
          <BookOpen
            className="w-8 h-8 mx-auto mb-4 text-[#9e5324] dark:text-[#d99b52]"
            aria-hidden="true"
          />
          <h2 className="font-display text-2xl font-medium text-[#241e18] dark:text-[#f3eadc] mb-2">
            {mode === 'favorites' ? 'No favorite stories saved yet' : 'No stories match this filter'}
          </h2>
          <p className="text-sm leading-relaxed text-[#5d5144] dark:text-[#b4a796] mb-6">
            {mode === 'favorites'
              ? 'Tap the heart on any bedtime story to keep your family’s favorites close at hand.'
              : 'Try viewing all stories or picking a random tale for tonight.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={mode === 'favorites' ? onBrowseLibrary : () => onSelectTag('All')}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#9e5324] text-[#fbf8f2] hover:bg-[#87451c] dark:bg-[#d99b52] dark:text-[#18120c] dark:hover:bg-[#e5aa62] transition-colors"
            >
              {mode === 'favorites' ? 'Browse Library' : 'Show All Stories'}
            </button>
            <button
              type="button"
              onClick={onSurpriseMe}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-[#ded4c4] dark:border-[#2e2620] text-[#4c4237] dark:text-[#d8ccb9] hover:border-[#bba992] dark:hover:border-[#4b3f35] transition-colors"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Surprise Me</span>
            </button>
          </div>
        </section>
      ) : (
        /* Story Card Grid */
        <section
          aria-label={mode === 'favorites' ? 'Favorite stories' : 'Bedtime story library'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          data-testid="story-grid"
        >
          {stories.map((story) => {
            const isFavorite = favorites.includes(story.id);
            const personalizedSubtitle = personalizeText(story.subtitle, profile);

            return (
              <article
                key={story.id}
                className="group relative flex flex-col rounded-2xl border border-[#e3dacb] dark:border-[#2a231d] bg-[#fbf8f2] dark:bg-[#1b1714] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* Favorite Button (sibling to open button — never nested) */}
                <button
                  type="button"
                  onClick={() => onToggleFavorite(story.id)}
                  aria-pressed={isFavorite}
                  aria-label={
                    isFavorite
                      ? `Remove ${story.title} from Favorites`
                      : `Save ${story.title} to Favorites`
                  }
                  className={`absolute top-3 right-3 z-10 w-10 h-10 rounded-full flex items-center justify-center border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d99b52] ${
                    isFavorite
                      ? 'bg-[#9e5324] border-[#9e5324] text-[#fbf8f2] dark:bg-[#d99b52] dark:border-[#d99b52] dark:text-[#18120c]'
                      : 'bg-[#12100e]/65 border-white/15 text-[#f5ede0] hover:bg-[#12100e]/85'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {/* Primary Card Action Button */}
                <button
                  type="button"
                  onClick={() => onOpenStory(story.id)}
                  className="text-left flex flex-col flex-1 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52]"
                >
                  <div className="w-full aspect-[16/10] bg-[#161412]">
                    <StoryIllustration
                      story={story}
                      pageIndex={0}
                      skyMood={story.pages[0]?.skyMood}
                      accentProp={story.pages[0]?.accentProp}
                      variant="cover"
                      className="w-full h-full"
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    {/* Unboxed clean metadata line (Zero-Pill Discipline) */}
                    <p className="text-xs text-[#736455] dark:text-[#9f9180] mb-2">
                      <span>{story.length}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{story.tags.join(' · ')}</span>
                    </p>

                    <h2 className="font-display text-xl font-medium leading-snug text-[#241e18] dark:text-[#f3eadc] group-hover:text-[#9e5324] dark:group-hover:text-[#d99b52] transition-colors text-balance">
                      {story.title}
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-[#5d5144] dark:text-[#b4a796]">
                      {personalizedSubtitle}
                    </p>

                    <div className="mt-auto pt-4 flex items-center justify-between text-xs font-medium text-[#7a6b5b] dark:text-[#a89b8c] tabular-nums">
                      <span>{story.pages.length} pages</span>
                      <span className="text-[#9e5324] dark:text-[#d99b52]">Read story →</span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
};
