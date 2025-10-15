import React from 'react';
import { Link, useInRouterContext } from 'react-router-dom';

type SafeLinkProps = React.PropsWithChildren<{
  to: string;
  className?: string;
  onClick?: React.MouseEventHandler;
}>;

export function SafeLink({ to, className, children, onClick }: SafeLinkProps) {
  // If we're inside a Router, use Link; otherwise fall back to a normal anchor
  const inRouter = useInRouterContext();

  if (inRouter) {
    return (
      <Link to={to} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <a href={to} className={className} onClick={onClick}>
      {children}
    </a>
  );
}
