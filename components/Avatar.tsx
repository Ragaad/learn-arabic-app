import React from 'react';

interface AvatarProps {
  position: { top: number; left: number; opacity: number };
}

const AVATAR_URL = 'https://www.freepnglogos.com/uploads/bee-png/bee-icon-download-2.png'; // A cute flying bee

const Avatar: React.FC<AvatarProps> = ({ position }) => {
  return (
    <img
      src={AVATAR_URL}
      alt="" // Decorative image
      aria-hidden="true"
      className="w-16 h-16 md:w-20 md:h-20 object-contain transition-all duration-700 ease-in-out"
      style={{
        position: 'absolute',
        top: `${position.top}px`,
        left: `${position.left}px`,
        opacity: position.opacity,
        transform: 'translate(-50%, -50%)', // Center the avatar on the coordinates
        pointerEvents: 'none', // Make it non-interactive
        zIndex: 10,
      }}
    />
  );
};

export default Avatar;
