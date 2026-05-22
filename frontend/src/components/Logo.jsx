import React from 'react';
import YofsLogo from '../assets/yofs-logo.jpg';

export default function Logo({ className = '', variant = 'horizontal', size = 'md' }) {
  const isHorizontal = variant === 'horizontal';

  let imageSize = 'w-12 h-12';
  let textSize = 'text-xl';
  let subTextSize = 'text-[9px]';

  if (size === 'sm') {
    imageSize = 'w-10 h-10';
    textSize = 'text-lg';
    subTextSize = 'text-[7px]';
  } else if (size === 'lg') {
    imageSize = 'w-16 h-16';
    textSize = 'text-3xl';
    subTextSize = 'text-[12px]';
  } else if (size === 'xl') {
    imageSize = 'w-24 h-24';
    textSize = 'text-5xl';
    subTextSize = 'text-[16px]';
  }

  const logoImage = (
    <img
      src={YofsLogo}
      alt="YOFS logo"
      className={`${imageSize} rounded-2xl object-cover shadow-2xl border border-white/10 ${isHorizontal ? '' : 'mx-auto'}`}
    />
  );

  const textLabel = (
    <div className={`flex flex-col ${isHorizontal ? 'items-start ml-3' : 'items-center mt-3'}`}>
      <span className={`${textSize} font-display font-bold tracking-wider text-white flex items-center`}>
        YOFS
        <span className="text-yofs-blue-neon font-black">.</span>
      </span>
      <span className={`${subTextSize} uppercase font-medium tracking-[0.25em] text-gray-400`}>
        Enterprise Solutions
      </span>
    </div>
  );

  if (isHorizontal) {
    return (
      <div className={`flex items-center group cursor-pointer ${className}`}>
        {logoImage}
        {textLabel}
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center text-center group cursor-pointer ${className}`}>
      {logoImage}
      {textLabel}
    </div>
  );
}
