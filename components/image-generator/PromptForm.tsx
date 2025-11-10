
import React from 'react';
import { useImageStore } from '../../stores/imageStore';
import { ArtStyle, AspectRatio } from '../../types';
import Button from '../ui/Button';
import { BoltIcon, PhotoIcon, Square3Stack3DIcon, VideoCameraIcon } from '@heroicons/react/24/outline';

const PromptForm: React.FC = () => {
  const { 
    prompt, 
    setPrompt, 
    artStyle, 
    setArtStyle, 
    aspectRatio, 
    setAspectRatio,
    isLoading,
    generateImage
  } = useImageStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    generateImage();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full space-y-6">
      <div className="flex-grow flex flex-col space-y-6">
        <div>
          <label htmlFor="prompt" className="block text-lg font-semibold mb-2 text-gray-700 dark:text-gray-300">
            Describe your image
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A majestic lion wearing a crown, sitting on a throne in a futuristic city"
            className="w-full h-40 p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-colors"
            disabled={isLoading}
          />
        </div>

        <div>
          <label htmlFor="artStyle" className="block text-lg font-semibold mb-2 text-gray-700 dark:text-gray-300">
            Artistic Style
          </label>
          <select
            id="artStyle"
            value={artStyle}
            onChange={(e) => setArtStyle(e.target.value as ArtStyle)}
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-colors"
            disabled={isLoading}
          >
            {Object.values(ArtStyle).map((style) => (
              <option key={style} value={style} className="capitalize">
                {style.replace(/([A-Z])/g, ' $1').replace(/-/g, ' ').trim()}
              </option>
            ))}
          </select>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2 text-gray-700 dark:text-gray-300">Aspect Ratio</h3>
          <div className="grid grid-cols-3 gap-4">
            {(Object.values(AspectRatio) as AspectRatio[]).map((ratio) => (
              <button
                key={ratio}
                type="button"
                onClick={() => setAspectRatio(ratio)}
                disabled={isLoading}
                className={`flex flex-col items-center justify-center p-3 border-2 rounded-lg transition-all duration-200 ${
                  aspectRatio === ratio
                    ? 'border-brand-primary bg-brand-light dark:bg-brand-dark text-brand-primary dark:text-white'
                    : 'border-gray-300 dark:border-gray-600 hover:border-brand-secondary dark:hover:border-brand-secondary'
                }`}
              >
                {ratio === '1:1' && <Square3Stack3DIcon className="w-6 h-6 mb-1"/>}
                {ratio === '9:16' && <div className="w-4 h-6 mb-1 border-2 border-current rounded-sm"></div>}
                {ratio === '16:9' && <div className="w-6 h-4 mb-1 border-2 border-current rounded-sm"></div>}
                <span className="font-medium text-sm">{ratio}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex-shrink-0">
        <Button type="submit" disabled={isLoading} className="w-full text-lg">
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Generating...</span>
            </>
          ) : (
             <>
              <BoltIcon className="w-6 h-6" />
              <span>Generate Image</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
};

export default PromptForm;
