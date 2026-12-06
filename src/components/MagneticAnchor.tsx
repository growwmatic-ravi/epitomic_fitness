import React from 'react';
import { useMagnetic } from '../lib/useMagnetic';

interface MagneticAnchorProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  strength?: number;
  wrapperClassName?: string;
}

/**
 * Separates the GSAP magnetic transform (outer span) from Tailwind hover scale/shadow
 * (inner anchor) so both compose cleanly without CSS/inline-transform overrides.
 */
export const MagneticAnchor: React.FC<MagneticAnchorProps> = ({
  strength = 0.2,
  wrapperClassName = 'inline-block',
  className = '',
  children,
  ...rest
}) => {
  const ref = useMagnetic<HTMLSpanElement>(strength);

  return (
    <span ref={ref} className={`will-change-transform ${wrapperClassName}`}>
      <a className={className} {...rest}>
        {children}
      </a>
    </span>
  );
};
