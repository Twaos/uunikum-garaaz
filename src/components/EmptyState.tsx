import React from 'react';

const EmptyState: React.FC = () => {
  return (
    <div className="text-center py-5 animate__animated animate__fadeIn">
      <div className="display-1 mb-3">🚗💨</div>
      <h3 className="text-white mb-2">No Vintage Cars Yet</h3>
      <p className="text-white-50">Start your unicorn collection by adding a classic car above!</p>
    </div>
  );
};

export default EmptyState;