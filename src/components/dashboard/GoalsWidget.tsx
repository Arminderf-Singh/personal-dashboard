import { FlagIcon } from '@heroicons/react/24/outline';
import { WidgetCard } from '@/components/ui/WidgetCard';

export default function GoalsWidget() {
  return (
    <WidgetCard
      title="Goals"
      icon={<FlagIcon className="w-5 h-5" />}
      onConfigure={() => console.log('Configure goals')}
      onRemove={() => console.log('Remove widget')}
      footerActions={
        <button className="text-xs bg-yellow-500/30 hover:bg-yellow-500/40 px-3 py-1 rounded-full transition">
          + New Goal
        </button>
      }
    >
      <div className="h-full flex items-center justify-center text-white/70">
        <p>Goals progress will appear here</p>
      </div>
    </WidgetCard>
  );
}