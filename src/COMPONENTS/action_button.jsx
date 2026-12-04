import { ArrowUpRightIcon } from './icons';

export default function ActionButton({
  label,
  variant = 'green',
  href,
  onClick,
  icon,
}) {
  const className = `btn-pill btn-pill--${variant}`;

  const content = (
    <>
      <span>{label}</span>
      <span className="btn-pill__icon" aria-hidden="true">
        {icon || (
          <ArrowUpRightIcon
            size={14}
            color={variant === 'green' ? '#2E5E3B' : '#FEFEFE'}
          />
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {content}
    </button>
  );
}
