import type { CSSProperties, FC } from 'react';

export interface LanyardProps {
  frontImage?: string;
  backImage?: string;
  imageFit?: 'cover' | 'contain';
  cardColor?: string;
  orientation?: 'portrait' | 'landscape';
  finish?: 'glossy' | 'matte' | 'satin' | 'holographic' | 'metallic';
  cornerRadius?: number;
  size?: number;
  anchor?: 'left' | 'center' | 'right';
  strapLength?: number;
  strapImage?: string;
  strapColor?: string;
  strapWidth?: number;
  metal?: 'silver' | 'gold' | 'graphite';
  gravity?: number;
  damping?: number;
  elasticity?: number;
  breeze?: number;
  interactive?: boolean;
  intro?: boolean;
  flipped?: boolean;
  reducedMotion?: boolean;
  onFlipChange?: (flipped: boolean) => void;
  onWebGLError?: () => void;
  className?: string;
  style?: CSSProperties;
}

declare const Lanyard: FC<LanyardProps>;
export default Lanyard;
