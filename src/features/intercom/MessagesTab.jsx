import { Button } from '@/components/ui/Button';

const relative = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

function timeAgo(date) {
  const minutes = Math.round((new Date(date) - Date.now()) / 60000);
  if (minutes > -60) return relative.format(minutes, 'minute');
  if (minutes > -1440) return relative.format(Math.round(minutes / 60), 'hour');
  return relative.format(Math.round(minutes / 1440), 'day');
}

export default function MessagesTab({ conversations, onOpen, onNew }) {
  return (
    <div className="flex h-full flex-col">
      <h2 className="px-5 pt-5 pb-3 text-xl font-semibold tracking-tight">Messages</h2>

      {conversations.length === 0 ? (
        <p className="flex-1 px-5 py-10 text-center text-sm text-muted-foreground">
          No conversations yet.
        </p>
      ) : (
        <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain px-3">
          {conversations.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onOpen(item.id)}
                className="w-full cursor-pointer rounded-lg bg-muted px-4 py-3 text-left hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span className="block truncate text-sm font-medium">{item.preview}</span>
                <span className="text-xs text-muted-foreground">{timeAgo(item.updatedAt)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="p-4 text-center">
        <Button type="button" pill onClick={onNew}>
          Ask a question
        </Button>
      </div>
    </div>
  );
}
