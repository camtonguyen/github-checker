import { GitFork } from 'lucide-react';
import type { TechStack } from '../types';
import { memo } from 'react';

const RepositoryStats = memo((techStack: TechStack) => {
  return (
    <div className='mt-8 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20'>
      <h3 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
        <GitFork className='text-purple-400' />
        Repository Overview
      </h3>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        <div className='text-center'>
          <div className='text-3xl font-bold text-purple-400 mb-1'>
            {techStack?.totalRepos}
          </div>
          <div className='text-gray-400 text-sm'>Total Repositories</div>
        </div>
        <div className='text-center'>
          <div className='text-3xl font-bold text-green-400 mb-1'>
            {techStack?.publicRepos}
          </div>
          <div className='text-gray-400 text-sm'>Public Repositories</div>
        </div>
        <div className='text-center'>
          <div className='text-3xl font-bold text-blue-400 mb-1'>
            {Object.keys(techStack?.languages || {}).length}
          </div>
          <div className='text-gray-400 text-sm'>Languages Used</div>
        </div>
      </div>
    </div>
  );
});

RepositoryStats.displayName = 'RepositoryStats';

export default RepositoryStats;
