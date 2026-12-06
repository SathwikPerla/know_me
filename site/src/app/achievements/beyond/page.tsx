import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';
import { AchievementList } from '@/components/achievement-list';
import { beyondAchievements } from '@/content/achievements-beyond';

export const metadata: Metadata = { title: 'Beyond tech' };

export default function BeyondAchievementsPage() {
  return (
    <PageShell title="Beyond tech">
      <AchievementList items={beyondAchievements} />
    </PageShell>
  );
}
