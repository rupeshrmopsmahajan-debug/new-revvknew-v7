import { cn } from '@/lib/cn';

export default function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}) {
  return (
    <div className={cn('section-head', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {description && <p className="section-lead">{description}</p>}
    </div>
  );
}
