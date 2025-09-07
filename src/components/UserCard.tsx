import type { UserData } from '../types';
import { User, ExternalLink } from 'lucide-react';
import { memo } from 'react';

const UserCard = memo(({ userData }: { userData: UserData }) => {
  return (
    <div className='bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-8 border border-white/20'>
      <div className='flex items-start gap-6'>
        <img
          src={userData.avatar_url}
          alt={userData.name || userData.login}
          className='w-24 h-24 rounded-full border-4 border-purple-400'
        />
        <div className='flex-1'>
          <h2 className='text-2xl font-bold text-white mb-2'>
            {userData.name || userData.login}
          </h2>
          <p className='text-gray-300 mb-3'>@{userData.login}</p>
          {userData.bio && <p className='text-gray-400 mb-4'>{userData.bio}</p>}
          <div className='flex flex-wrap gap-6 text-sm text-gray-300'>
            <span className='flex items-center gap-1'>
              <User className='w-4 h-4' />
              {userData.followers} followers
            </span>
            <span>{userData.following} following</span>
            <span>{userData.public_repos} repositories</span>
            {userData.location && <span>📍 {userData.location}</span>}
          </div>
          {userData.html_url && (
            <a
              href={userData.html_url}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-1 mt-3 text-purple-400 hover:text-purple-300 transition-colors'
            >
              <ExternalLink className='w-4 h-4' />
              View Profile
            </a>
          )}
        </div>
      </div>
    </div>
  );
});

UserCard.displayName = 'UserCard';
export default UserCard;
