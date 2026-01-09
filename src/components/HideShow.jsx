import React, { useState } from 'react';


const HideShow = () => {
  
  const [isVisible, setIsVisible] = useState(false);

  
  const toggleDetails = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div className="flex flex-col items-center justify-center ">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-sm w-full text-center">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Toggle Component</h1>
        
       
        <button
          onClick={toggleDetails}
          className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
            isVisible 
              ? 'bg-red-500 hover:bg-red-600 text-white' 
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          {isVisible ? 'Hide Details' : 'Show Details'}
        </button>

       
        <div className="mt-6 h-12"> 
          {isVisible && (
            <p className="text-gray-600 animate-fade-in">
              These are the details.
            </p>
          )}
        </div>

        <br />
        
        
      </div>
    </div>
  );
};

export default HideShow