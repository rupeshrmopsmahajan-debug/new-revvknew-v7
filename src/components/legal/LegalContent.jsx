const text = 'text-sm leading-relaxed text-muted-foreground sm:text-base';

export function Paragraphs({ items }) {
  return items?.map((item) => (
    <p key={item} className={`${text} mb-4 max-w-[68ch]`}>
      {item}
    </p>
  ));
}

export function Bullets({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="mb-4 max-w-[68ch] space-y-3">
      {items.map((item) => (
        <li key={item.title} className={`${text} flex gap-3`}>
          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
          <span>
            <strong className="font-medium text-foreground">{item.title}</strong> {item.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function CookieTable({ category, columns }) {
  return (
    <div className="overflow-hidden rounded-lg bg-muted/60">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <p className="max-w-[52ch] text-sm text-muted-foreground">{category.description}</p>
        <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
          {category.status}
        </span>
      </div>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={category.title}>
        <table className="w-full min-w-136 text-start text-sm">
          <thead>
            <tr className="bg-muted text-muted-foreground">
              {[columns.name, columns.purpose, columns.duration].map((label) => (
                <th key={label} scope="col" className="px-4 py-2.5 text-start font-medium">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {category.cookies.map((cookie) => (
              <tr key={cookie.name} className="align-top">
                <th scope="row" className="px-4 py-3 text-start font-mono text-xs font-medium">
                  {cookie.name}
                </th>
                <td className="px-4 py-3 text-muted-foreground">{cookie.purpose}</td>
                <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                  {cookie.duration}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
