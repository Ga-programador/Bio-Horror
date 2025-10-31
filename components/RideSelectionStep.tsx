import React from 'react';

interface StoryContentProps {
  narrative: string;
  choices: string[];
  onChoice: (choice: string) => void;
}

const StoryContent: React.FC<StoryContentProps> = ({ narrative, choices, onChoice }) => {
  return (
    <div key={narrative} className="w-full h-full flex flex-col justify-between p-4 bg-black/30 border border-green-500/20 animate-text-fade-in">
      <div className="overflow-y-auto pr-2">
        <p className="text-lg text-green-300/90 whitespace-pre-wrap leading-relaxed">
            {narrative}
        </p>
      </div>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {choices.map((choice, index) => (
          <button
            key={index}
            onClick={() => onChoice(choice)}
            className="w-full text-left p-3 border border-green-500/50 text-green-400 hover:bg-green-500 hover:text-black transition-colors duration-200"
          >
           &gt; {choice}
          </button>
        ))}
      </div>
      <style>{`
        @keyframes text-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-text-fade-in {
          animation: text-fade-in 1.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default StoryContent;
