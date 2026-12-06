import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';
import { AchievementList } from '@/components/achievement-list';
import { techAchievements } from '@/content/achievements-tech';

export const metadata: Metadata = { title: 'Tech achievements' };

export default function TechAchievementsPage() {
  return (
    <PageShell title="Tech achievements">
      <AchievementList items={techAchievements} />
    </PageShell>
  );
}
