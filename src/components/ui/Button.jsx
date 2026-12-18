import { Link } from '@/features/i18n/navigation';

export function Button({
  as,
  href,
  variant = 'default',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  pill = false,
  leftIcon,
  rightIcon,
  iconMotion,
  className,
  children,
  type = 'button',
  ...props
}) {
  const Component = as ?? (href ? Link : 'button');
  const inactive = disabled || loading;

  const classes = [
    'ui-btn',
    size !== 'md' && `ui-btn-${size}`,
    `ui-btn-${variant}`,
    fullWidth && 'ui-btn-full',
    pill && 'ui-btn-pill',
    loading && 'ui-btn-loading',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const state =
    Component === 'button'
      ? { type, disabled: inactive }
      : { href, 'aria-disabled': inactive || undefined, tabIndex: inactive ? -1 : undefined };

  return (
    <Component
      className={classes}
      data-motion={iconMotion}
      aria-busy={loading || undefined}
      {...state}
      {...props}
    >
      {loading && <span className="ui-btn-spinner" aria-hidden="true" />}
      <span className="ui-btn-content">
        {leftIcon && <span className="ui-btn-icon-wrap">{leftIcon}</span>}
        {size === 'icon' ? <span className="ui-btn-icon-wrap">{children}</span> : children}
        {rightIcon && <span className="ui-btn-icon-wrap">{rightIcon}</span>}
      </span>
    </Component>
  );
}
