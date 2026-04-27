import React from 'react';

interface BorderAnimatedContainerProps {
  children: React.ReactNode;
}

const BorderAnimatedContainer: React.FC<BorderAnimatedContainerProps> = ({ children }) => {
  return (
    <div className="relative w-full max-w-6xl min-h-[680px] border border-gray-600 rounded-lg overflow-hidden flex">
      {children}
    </div>
  );
};

export default BorderAnimatedContainer;