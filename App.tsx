import React, { useState, useCallback } from 'react';
import { generateGamePitch, generateImages, generateCharacterNarrative } from './services/geminiService';
import type { ImageUrl } from './types';
import { Loader } from './components/Loader';
import { ImageGrid } from './components/ImageGrid';
import { WorkflowTutorial } from './components/WorkflowTutorial';

type LoadingState = {
  pitch: boolean;
  characters: boolean;
  narrative: boolean;
  environments: boolean;
};

const App: React.FC = () => {
  const [gameIdea, setGameIdea] = useState('');
  const [gamePitch, setGamePitch] = useState<string | null>(null);
  const [characters, setCharacters] = useState<ImageUrl[]>([]);
  const [selectedCharIndex, setSelectedCharIndex] = useState<number | null>(null);
  const [characterNarrative, setCharacterNarrative] = useState<string | null>(null);
  const [environments, setEnvironments] = useState<ImageUrl[]>([]);
  const [isLoading, setIsLoading] = useState<LoadingState>({
    pitch: false,
    characters: false,
    narrative: false,
    environments: false,
  });
  const [error, setError] = useState<string | null>(null);

  const handleGeneratePitch = useCallback(async () => {
    if (!gameIdea) return;
    setIsLoading(prev => ({ ...prev, pitch: true }));
    setError(null);
    try {
      const pitch = await generateGamePitch(gameIdea);
      setGamePitch(pitch);
    } catch (err) {
      setError('Failed to generate game pitch. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsLoading(prev => ({ ...prev, pitch: false }));
    }
  }, [gameIdea]);

  const handleGenerateCharacters = useCallback(async () => {
    if (!gamePitch) return;
    setIsLoading(prev => ({ ...prev, characters: true }));
    setError(null);
    try {
      const prompt = `Generate 4 distinct character concept art images for a game with the following pitch. Focus on varied designs that fit the game's theme. Pitch: "${gamePitch}"`;
      const images = await generateImages(prompt);
      setCharacters(images);
    } catch (err) {
      setError('Failed to generate characters. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsLoading(prev => ({ ...prev, characters: false }));
    }
  }, [gamePitch]);

  const handleSelectCharacter = useCallback(async (index: number) => {
    setSelectedCharIndex(index);
    if (!gamePitch) return;
    setIsLoading(prev => ({ ...prev, narrative: true }));
    setError(null);
    setCharacterNarrative(null);
    try {
      const narrative = await generateCharacterNarrative(gamePitch);
      setCharacterNarrative(narrative);
    } catch (err) {
      setError('Failed to generate character narrative. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsLoading(prev => ({ ...prev, narrative: false }));
    }
  }, [gamePitch]);

  const handleGenerateEnvironments = useCallback(async () => {
    if (!gamePitch || !characterNarrative) return;
    setIsLoading(prev => ({ ...prev, environments: true }));
    setError(null);
    try {
      const prompt = `Generate a mood board of 4 distinct environment concepts for a game. The game's pitch is: "${gamePitch}". The main character's story is: "${characterNarrative}"`;
      const images = await generateImages(prompt);
      setEnvironments(images);
    } catch (err) {
      setError('Failed to generate environments. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsLoading(prev => ({ ...prev, environments: false }));
    }
  }, [gamePitch, characterNarrative]);

  const GlowButton: React.FC<{ onClick: () => void; disabled: boolean; children: React.ReactNode; className?: string }> = ({ onClick, disabled, children, className = '' }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative inline-flex items-center justify-center px-6 py-3 overflow-hidden font-bold text-white rounded-lg group transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#e040fb] via-[#e040fb] to-[#00f2fe] opacity-0 group-hover:opacity-100 group-disabled:opacity-50 transition-opacity duration-300"></span>
      <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#e040fb] to-[#00f2fe] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out"></span>
      <span className="relative flex items-center gap-2">
        {disabled && <Loader size="sm" />}
        {children}
      </span>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#1a1a2e] text-[#f0f0f0] p-4 sm:p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#e040fb] to-[#00f2fe]">
            Indie Game Concept Prototyper
          </h1>
          <p className="mt-4 text-lg text-gray-300">Bring your game ideas to life with the power of AI.</p>
          <WorkflowTutorial />
        </header>

        {error && (
          <div className="bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg mb-8" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {/* Step 1: Game Idea Input */}
        <section className="mb-12 p-6 bg-[#3b3b4d]/20 rounded-xl border border-white/10 shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-[#e040fb]">1. Enter Your Game Idea</h2>
          <textarea
            className="w-full p-4 rounded-lg bg-[#2c2c3a] text-[#f0f0f0] border-2 border-transparent focus:border-[#e040fb] focus:ring-2 focus:ring-[#e040fb] transition-all duration-300 shadow-inner"
            rows={4}
            placeholder="e.g., A cozy farming sim in a post-apocalyptic world where plants have magical properties."
            value={gameIdea}
            onChange={(e) => setGameIdea(e.target.value)}
          />
          <div className="text-right mt-4">
            <GlowButton onClick={handleGeneratePitch} disabled={!gameIdea || isLoading.pitch}>
              Generate Pitch
            </GlowButton>
          </div>
        </section>

        {/* Step 2: Game Pitch */}
        {(isLoading.pitch || gamePitch) && (
          <section className="mb-12 p-6 bg-[#3b3b4d]/20 rounded-xl border border-white/10 shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-[#e040fb]">2. Game Pitch</h2>
            {isLoading.pitch ? <div className="flex justify-center p-8"><Loader /></div> : (
              <details open className="group">
                <summary className="cursor-pointer text-lg font-medium list-none flex justify-between items-center text-gray-300 group-hover:text-white">
                  <span>View Generated Pitch</span>
                  <span className="transition-transform duration-300 group-open:rotate-90">&#x276F;</span>
                </summary>
                <div className="mt-4 p-4 whitespace-pre-wrap bg-[#3b3b4d] text-[#f0f0f0] rounded-lg border border-white/10">
                  {gamePitch}
                </div>
              </details>
            )}
            {gamePitch && !isLoading.pitch && (
              <div className="text-right mt-4">
                <GlowButton onClick={handleGenerateCharacters} disabled={isLoading.characters}>
                  Generate Characters
                </GlowButton>
              </div>
            )}
          </section>
        )}

        {/* Step 3: Characters */}
        {(isLoading.characters || characters.length > 0) && (
          <section className="mb-12 p-6 bg-[#3b3b4d]/20 rounded-xl border border-white/10 shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-[#e040fb]">3. Character Concepts</h2>
            {isLoading.characters ? <div className="flex justify-center p-8"><Loader /></div> : (
              <ImageGrid images={characters} selectedIndex={selectedCharIndex} onSelect={handleSelectCharacter} />
            )}
          </section>
        )}

        {/* Step 4: Narrative */}
        {(isLoading.narrative || characterNarrative) && (
           <section className="mb-12 p-6 bg-[#3b3b4d]/20 rounded-xl border border-white/10 shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-[#00f2fe]">4. Character Narrative</h2>
            {isLoading.narrative ? <div className="flex justify-center p-8"><Loader /></div> : (
              <>
                <textarea
                  className="w-full p-4 rounded-lg bg-[#3b3b4d] text-[#f0f0f0] border-2 border-transparent focus:border-[#00f2fe] focus:ring-2 focus:ring-[#00f2fe] transition-all duration-300 shadow-inner"
                  rows={6}
                  value={characterNarrative || ''}
                  onChange={(e) => setCharacterNarrative(e.target.value)}
                />
                <div className="text-right mt-4">
                  <GlowButton onClick={handleGenerateEnvironments} disabled={isLoading.environments}>
                    Generate Environments
                  </GlowButton>
                </div>
              </>
            )}
          </section>
        )}

        {/* Step 5: Environments */}
        {(isLoading.environments || environments.length > 0) && (
          <section className="p-6 bg-[#3b3b4d]/20 rounded-xl border border-white/10 shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-[#00f2fe]">5. Environment Mood Board</h2>
            {isLoading.environments ? <div className="flex justify-center p-8"><Loader /></div> : (
              <ImageGrid images={environments} isSelectable={false} />
            )}
          </section>
        )}
      </div>
    </div>
  );
};

export default App;