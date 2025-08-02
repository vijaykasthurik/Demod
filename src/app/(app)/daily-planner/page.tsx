import { ScheduleGenerator } from '@/components/features/schedule-generator';

export default function DailyPlannerPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">AI Daily Planner</h1>
        <p className="text-muted-foreground">
          Generate a custom daily care schedule for your dog based on its age.
        </p>
      </div>
      <ScheduleGenerator />
    </div>
  );
}
