import { useState } from 'react';

function Footer() {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <footer className="border-t py-4 px-4 mt-auto bg-zinc-200">
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-3 text-sm text-gray-600">
        <span>Made by Yash for PMAccelerator</span>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="text-blue-600 hover:underline cursor-pointer"
        >
          [info]
        </button>
      </div>
      
      {showInfo && (
        <div className="max-w-2xl mx-auto mt-3 p-3 text-sm text-gray-700 bg-gray-50 border rounded">
          The Product Manager Accelerator Program is designed to support PM professionals 
          through every stage of their careers. From students looking for entry-level jobs 
          to Directors looking to take on a leadership role, our program has helped over 
          hundreds of students fulfill their career aspirations.{' '}
          <a 
            href="https://www.linkedin.com/school/pmaccelerator/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Read more →
          </a>
        </div>
      )}
    </footer>
  );
}

export default Footer;