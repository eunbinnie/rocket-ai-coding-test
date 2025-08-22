import { cn } from '@/utils/cn';
import Image from 'next/image';
import React from 'react';

interface ISpeechBubbleProps {
  imgSrc: string;
  bubbleClassName: string;
  text: string[];
  textClassName: string;
}

const SpeechBubble = ({
  imgSrc,
  bubbleClassName,
  text,
  textClassName,
}: ISpeechBubbleProps) => {
  return (
    <div className={bubbleClassName}>
      <Image src={imgSrc} alt="말풍선" fill priority sizes="max-width:100%" />
      <p
        className={cn(
          'absolute left-1/2 grid -translate-x-1/2 whitespace-nowrap text-center text-[clamp(1px,4.25vw,18px)] leading-[1.5]',
          textClassName,
        )}
      >
        {text.map((text, index) => (
          <span key={text + index}>{text}</span>
        ))}
      </p>
    </div>
  );
};

export default SpeechBubble;
