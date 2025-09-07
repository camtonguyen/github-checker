import { Code } from 'lucide-react';

const Header = () => {
  return (
    <>
      <section className='text-center mb-8'>
        <h1 className='text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3'>
          <Code className='text-purple-400' />
          GitHub Tech Stack Analyzer
        </h1>
        <p className='text-gray-300 text-lg'>
          Discover the technologies and programming languages used by any GitHub
          user
        </p>
      </section>
    </>
  );
};

export default Header;
