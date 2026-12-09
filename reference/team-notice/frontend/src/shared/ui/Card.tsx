import type { ReactNode } from 'react';

export interface CardProps {
  title?: string;
  headingLevel?: 2 | 3;
  as?: 'section' | 'article' | 'div';
  className?: string;
  children: ReactNode;
}

export function Card({ title, headingLevel = 2, as: Element = 'section', className, children }: CardProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const classes = ['ct-card', className].filter(Boolean).join(' ');
  return (
    <Element className={classes}>
      {title ? <Heading className="ct-card__title">{title}</Heading> : null}
      {children}
    </Element>
  );
}
