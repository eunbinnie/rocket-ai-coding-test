import { cn } from '@/utils/cn';
import React from 'react';

interface IOverlayProps {
  color: 'white' | 'black';
  className: string;
}

const Overlay = ({ color, className }: IOverlayProps) => {
  return (
    <div
      className={cn(
        'absolute w-full',
        color === 'white' && 'bg-overlay-light-down',
        color === 'black' && 'bg-overlay-dark-top',
        className,
      )}
    />
  );
};

export default Overlay;
