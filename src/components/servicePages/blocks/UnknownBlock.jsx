export function UnknownBlock({ block }) {
  if (process.env.NODE_ENV === 'production') return null;

  return (
    <section className="content-container py-6">
      <div className="rounded-3xl bg-muted p-6 text-sm">
        <p className="font-medium text-foreground">No component for “{String(block?.key)}” yet</p>
        <p className="mt-1 text-muted-foreground">
          Register it in <code>src/components/servicePages/blocks/index.jsx</code>.
        </p>
        <pre className="mt-4 overflow-x-auto rounded-2xl bg-background p-4 text-xs">
          {JSON.stringify(block?.data ?? {}, null, 2)}
        </pre>
      </div>
    </section>
  );
}
