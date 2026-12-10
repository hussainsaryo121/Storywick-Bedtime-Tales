import React, { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import type { ThemeMode, UserProfile, VibePreference } from '../types/story';
import { ALL_VIBES, sanitizeProfile } from '../utils/storyEngine';

interface SetupScreenProps {
  initialProfile: UserProfile;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onSave: (profile: UserProfile) => void;
  onSkip: () => void;
}

const VIBE_DESCRIPTIONS: Record<VibePreference, string> = {
  'Silly & Fun': 'Giggles, playful animals, and cozy absurdities',
  'Gentle & Calm': 'Hushed forests, soft lullabies, and sleepy skies',
  Adventurous: 'Lantern trails, tiny expeditions, and quiet bravery',
};

export const SetupScreen: React.FC<SetupScreenProps> = ({
  initialProfile,
  theme,
  onToggleTheme,
  onSave,
  onSkip,
}) => {
  const [name, setName] = useState(initialProfile.name);
  const [favoriteThing, setFavoriteThing] = useState(initialProfile.favoriteThing);
  const [vibe, setVibe] = useState<VibePreference | null>(initialProfile.vibe);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(sanitizeProfile({ name, favoriteThing, vibe }));
  };

  return (
    <main className="min-h-screen px-4 py-8 sm:py-14 flex flex-col justify-center items-center">
      <div className="w-full max-w-xl">
        <div className="flex items-center justify-between mb-8">
          <span className="font-display text-2xl font-semibold tracking-tight text-[#241e18] dark:text-[#efe6d8]">
            Storywick: Bedtime Tales
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'night' ? 'Switch to light mode' : 'Switch to night mode'}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-[#ded4c4] dark:border-[#2e2620] bg-[#fbf8f2] dark:bg-[#1b1714] text-[#5c5044] dark:text-[#c9bcaa] hover:text-[#241e18] dark:hover:text-[#f5ede0] transition-colors"
          >
            {theme === 'night' ? (
              <>
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4" aria-hidden="true" />
                <span>Night Mode</span>
              </>
            )}
          </button>
        </div>

        <section
          aria-labelledby="setup-heading"
          className="rounded-2xl border border-[#e3dacb] dark:border-[#2c251f] bg-[#fbf8f2] dark:bg-[#1b1714] p-6 sm:p-10"
        >
          <p className="text-xs tracking-widest uppercase text-[#7a6b5b] dark:text-[#9c8e7d] mb-2">
            Optional Bedtime Setup
          </p>
          <h1
            id="setup-heading"
            className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#241e18] dark:text-[#f3eadc] text-balance mb-3"
          >
            Tuck a familiar name into tonight’s stories
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#5d5144] dark:text-[#b4a796] mb-8">
            Everything stays right here on this device—no accounts, no cloud storage, and no internet needed once loaded.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="child-nickname"
                className="block text-sm font-medium text-[#2c241d] dark:text-[#e8decb] mb-2"
              >
                Child’s nickname
              </label>
              <input
                id="child-nickname"
                type="text"
                maxLength={32}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Maya (optional)"
                className="w-full px-4 py-3 rounded-lg border border-[#dad0bf] dark:border-[#332b24] bg-[#f6f1e7] dark:bg-[#14110f] text-[#241e18] dark:text-[#f2e9db] placeholder:text-[#9b8d7d] dark:placeholder:text-[#736659] focus:outline-none focus:ring-2 focus:ring-[#9e5324] dark:focus:ring-[#d99b52]"
              />
            </div>

            <div>
              <label
                htmlFor="favorite-thing"
                className="block text-sm font-medium text-[#2c241d] dark:text-[#e8decb] mb-2"
              >
                A favorite animal or thing
              </label>
              <input
                id="favorite-thing"
                type="text"
                maxLength={40}
                value={favoriteThing}
                onChange={(e) => setFavoriteThing(e.target.value)}
                placeholder="e.g., red panda, blue blanket, stars (optional)"
                className="w-full px-4 py-3 rounded-lg border border-[#dad0bf] dark:border-[#332b24] bg-[#f6f1e7] dark:bg-[#14110f] text-[#241e18] dark:text-[#f2e9db] placeholder:text-[#9b8d7d] dark:placeholder:text-[#736659] focus:outline-none focus:ring-2 focus:ring-[#9e5324] dark:focus:ring-[#d99b52]"
              />
            </div>

            <fieldset>
              <legend className="block text-sm font-medium text-[#2c241d] dark:text-[#e8decb] mb-3">
                Tonight’s story vibe
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ALL_VIBES.map((option) => {
                  const selected = vibe === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setVibe(selected ? null : option)}
                      aria-pressed={selected}
                      className={`text-left p-3.5 rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52] ${
                        selected
                          ? 'border-[#9e5324] bg-[#9e5324]/10 text-[#241e18] dark:border-[#d99b52] dark:bg-[#d99b52]/15 dark:text-[#f5ede0]'
                          : 'border-[#dfd5c5] dark:border-[#302822] bg-[#f6f1e7]/60 dark:bg-[#151210] text-[#4e4338] dark:text-[#b7aa99] hover:border-[#bba992] dark:hover:border-[#4b3f35]'
                      }`}
                    >
                      <div className="text-sm font-semibold mb-1">{option}</div>
                      <div className="text-xs leading-snug opacity-80">
                        {VIBE_DESCRIPTIONS[option]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
              <button
                type="button"
                onClick={onSkip}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#695d50] dark:text-[#a89b8c] hover:text-[#241e18] dark:hover:text-[#f3eadc] transition-colors"
              >
                Skip for now
              </button>

              <button
                type="submit"
                className="px-6 py-3 rounded-lg text-sm font-semibold bg-[#9e5324] text-[#fbf8f2] hover:bg-[#87451c] dark:bg-[#d99b52] dark:text-[#18120c] dark:hover:bg-[#e5aa62] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e5324] dark:focus-visible:outline-[#d99b52]"
              >
                Save &amp; Enter Library
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
};
