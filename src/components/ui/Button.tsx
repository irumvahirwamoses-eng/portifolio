import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconRight?: ReactNode;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorProps = CommonProps & {
  href: string;
  external?: boolean;
  download?: string;
  onClick?: () => void;
  'aria-label'?: string;
};

export function Button(props: ButtonProps | AnchorProps) {
  const { variant = 'primary', size = 'md', icon, iconRight, className, children } = props;
  const classes = cn('btn', `btn--${variant}`, `btn--${size}`, className);

  const content = (
    <>
      {icon && <span className="btn__icon">{icon}</span>}
      <span>{children}</span>
      {iconRight && <span className="btn__icon">{iconRight}</span>}
    </>
  );

  if ('href' in props && props.href) {
    return (
      <a
        href={props.href}
        className={classes}
        target={props.external ? '_blank' : undefined}
        rel={props.external ? 'noopener noreferrer' : undefined}
        download={props.download}
        onClick={props.onClick}
        aria-label={props['aria-label']}
      >
        {content}
      </a>
    );
  }

  const { variant: _v, size: _s, icon: _i, iconRight: _ir, className: _c, children: _ch, ...rest } = props as ButtonProps;
  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  );
}
