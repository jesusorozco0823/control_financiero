import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { LucideIcon } from 'lucide-react';

type OverviewCardProps = {
  title: string;
  value: string;
  icon: LucideIcon;
  description: string;
  isProgress?: boolean;
  progress?: number;
};

export function OverviewCard({
  title,
  value,
  icon: Icon,
  description,
  isProgress = false,
  progress = 0,
}: OverviewCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
        {isProgress && <Progress value={progress} className="mt-2 h-2" />}
      </CardContent>
    </Card>
  );
}
