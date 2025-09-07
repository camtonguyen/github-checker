import { techColors } from '../utils/constants';
import type { TechStack } from '../types';
import { Code, Star } from 'lucide-react';
import { memo } from 'react';

const TechStackAnalysis = memo((techStack: TechStack) => {
  // Get top languages sorted by usage
  const getTopLanguages = () => {
    if (!techStack?.languages) return [];
    return Object.entries(techStack.languages)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10);
  };

  // Get language color (simplified version)
  const getLanguageColor = (language: string) => {
    return techColors[language as keyof typeof techColors] || '#8a8a8a';
  };
  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
      {/* Programming Languages */}
      <div className='bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20'>
        <h3 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
          <Code className='text-purple-400' />
          Programming Languages
        </h3>
        <div className='space-y-3'>
          {getTopLanguages().map(([language, count]) => (
            <div key={language} className='flex items-center justify-between'>
              <div className='flex items-center gap-3'>
                <div
                  className='w-4 h-4 rounded-full'
                  style={{ backgroundColor: getLanguageColor(language) }}
                ></div>
                <span className='text-white font-medium'>{language}</span>
              </div>
              <div className='flex items-center gap-2'>
                <span className='text-gray-400 text-sm'>{count} repos</span>
                <div className='w-16 bg-gray-700 rounded-full h-2'>
                  <div
                    className='h-2 rounded-full'
                    style={{
                      backgroundColor: getLanguageColor(language),
                      width: `${
                        (count /
                          Math.max(...Object.values(techStack.languages))) *
                        100
                      }%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Frameworks & Tools */}
      <div className='bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20'>
        <h3 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
          <Star className='text-purple-400' />
          Frameworks & Tools
        </h3>
        {techStack.frameworks && techStack.frameworks.length > 0 ? (
          <div className='grid grid-cols-2 gap-2'>
            {techStack.frameworks.map((framework) => (
              <div
                key={framework}
                className='bg-purple-600/30 border border-purple-500/50 rounded-lg px-3 py-2 text-center text-white text-sm font-medium'
              >
                {framework}
              </div>
            ))}
          </div>
        ) : (
          <p className='text-gray-400'>
            No frameworks detected in repository names or descriptions
          </p>
        )}
      </div>
    </div>
  );
});

TechStackAnalysis.displayName = 'TechStackAnalysis';

export default TechStackAnalysis;
