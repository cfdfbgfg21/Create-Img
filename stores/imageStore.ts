
import { create } from 'zustand';
import { generateImageFromPrompt } from '../services/geminiService';
import { ArtStyle, AspectRatio } from '../types';

interface ImageState {
  prompt: string;
  artStyle: ArtStyle;
  aspectRatio: AspectRatio;
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;

  setPrompt: (prompt: string) => void;
  setArtStyle: (style: ArtStyle) => void;
  setAspectRatio: (ratio: AspectRatio) => void;
  generateImage: () => Promise<void>;
  reset: () => void;
}

export const useImageStore = create<ImageState>((set, get) => ({
  prompt: '',
  artStyle: ArtStyle.Photographic,
  aspectRatio: AspectRatio.Square,
  imageUrl: null,
  isLoading: false,
  error: null,

  setPrompt: (prompt) => set({ prompt }),
  setArtStyle: (style) => set({ artStyle: style }),
  setAspectRatio: (ratio) => set({ aspectRatio: ratio }),

  generateImage: async () => {
    const { prompt, artStyle, aspectRatio } = get();
    if (!prompt) {
      set({ error: 'Please enter a prompt to generate an image.' });
      return;
    }

    set({ isLoading: true, error: null, imageUrl: null });

    try {
      const generatedUrl = await generateImageFromPrompt(prompt, artStyle, aspectRatio);
      set({ imageUrl: generatedUrl, isLoading: false });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      set({ error: errorMessage, isLoading: false });
    }
  },

  reset: () => {
    set({
      prompt: '',
      imageUrl: null,
      isLoading: false,
      error: null,
    });
  },
}));
