import {
  IconApi,
  IconBell,
  IconBolt,
  IconBrandAirtable,
  IconBrandApple,
  IconBrandAsana,
  IconBrandAws,
  IconBrandAzure,
  IconBrandBitbucket,
  IconBrandDiscord,
  IconBrandDocker,
  IconBrandDropbox,
  IconBrandFigma,
  IconBrandFirebase,
  IconBrandFramer,
  IconBrandGithub,
  IconBrandGitlab,
  IconBrandGmail,
  IconBrandGoogle,
  IconBrandGoogleAnalytics,
  IconBrandGoogleDrive,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandMongodb,
  IconBrandNextjs,
  IconBrandNotion,
  IconBrandPaypal,
  IconBrandReact,
  IconBrandSketch,
  IconBrandSlack,
  IconBrandSpotify,
  IconBrandStripe,
  IconBrandSupabase,
  IconBrandTailwind,
  IconBrandTeams,
  IconBrandTelegram,
  IconBrandTrello,
  IconBrandVercel,
  IconBrandWhatsapp,
  IconBrandX,
  IconBrandYoutube,
  IconBrandZapier,
  IconBrandZoom,
  IconCalendar,
  IconChartBar,
  IconCloud,
  IconCode,
  IconDatabase,
  IconLock,
  IconMail,
  IconMessageCircle,
  IconPlugConnected,
  IconRocket,
  IconSettings,
  IconShieldCheck,
  IconWebhook,
} from '@tabler/icons-react';

import { cn } from '@/lib/cn';

const ICONS = [
  IconApi,
  IconBell,
  IconBolt,
  IconBrandAirtable,
  IconBrandApple,
  IconBrandAsana,
  IconBrandAws,
  IconBrandAzure,
  IconBrandBitbucket,
  IconBrandDiscord,
  IconBrandDocker,
  IconBrandDropbox,
  IconBrandFigma,
  IconBrandFirebase,
  IconBrandFramer,
  IconBrandGithub,
  IconBrandGitlab,
  IconBrandGmail,
  IconBrandGoogle,
  IconBrandGoogleAnalytics,
  IconBrandGoogleDrive,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandMongodb,
  IconBrandNextjs,
  IconBrandNotion,
  IconBrandPaypal,
  IconBrandReact,
  IconBrandSketch,
  IconBrandSlack,
  IconBrandSpotify,
  IconBrandStripe,
  IconBrandSupabase,
  IconBrandTailwind,
  IconBrandTeams,
  IconBrandTelegram,
  IconBrandTrello,
  IconBrandVercel,
  IconBrandWhatsapp,
  IconBrandX,
  IconBrandYoutube,
  IconBrandZapier,
  IconBrandZoom,
  IconCalendar,
  IconChartBar,
  IconCloud,
  IconCode,
  IconDatabase,
  IconLock,
  IconMail,
  IconMessageCircle,
  IconPlugConnected,
  IconRocket,
  IconSettings,
  IconShieldCheck,
  IconWebhook,
];

// Seeded random: same result on server and client (no hydration mismatch)
function createRandom(seed) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(list, random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function IconTileGrid({
  rows = 5,
  cols = 5,
  tiles = [],
  offset = 0,
  tileClassName = 'bg-card',
  emptyClassName = 'bg-muted/40',
}) {
  // One shared shuffle; each block takes its own part of it, so icons never repeat
  const icons = shuffle(ICONS, createRandom('tiles'));
  const iconAt = new Map(
    tiles.map((t, i) => [`${t.row}_${t.col}`, icons[(offset + i) % icons.length]]),
  );

  return (
    <div
      aria-hidden="true"
      className="grid aspect-square w-full max-w-xs gap-2 mask-[radial-gradient(ellipse_at_center,black,black,transparent)] sm:max-w-sm sm:gap-3"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: rows * cols }, (_, i) => {
        const Icon = iconAt.get(`${Math.floor(i / cols)}_${i % cols}`);
        return (
          <div
            key={i}
            className={cn(
              'flex aspect-square items-center justify-center rounded-md',
              Icon ? tileClassName : emptyClassName,
            )}
          >
            {Icon && <Icon className="size-1/2 text-primary" stroke={1.5} />}
          </div>
        );
      })}
    </div>
  );
}
