const UserCardSkeleton = () => (
  <div className='animate-pulse bg-white/10 rounded-2xl p-6'>
    <div className='flex items-start gap-6'>
      <div className='w-24 h-24 bg-gray-600 rounded-full' />
      <div className='flex-1 space-y-2'>
        <div className='h-6 bg-gray-600 rounded w-1/3' />
        <div className='h-4 bg-gray-600 rounded w-1/4' />
      </div>
    </div>
  </div>
);

export default UserCardSkeleton;
