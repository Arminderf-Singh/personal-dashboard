import { FilmIcon } from '@heroicons/react/24/outline';
import { WidgetCard } from '@/components/ui/WidgetCard';

export default function MediaWidget() {
  return (
    <WidgetCard
      title="Media"
      icon={<FilmIcon className="w-5 h-5" />}
      onConfigure={() => console.log('Configure media')}
      onRemove={() => console.log('Remove widget')}
      footerActions={
        <button className="text-xs bg-purple-500/30 hover:bg-purple-500/40 px-3 py-1 rounded-full transition">
          + Add Media
        </button>
      }
    >
      <div className="h-full flex items-center justify-center text-white/70">
        <p>Media queue will appear here</p>
      </div>
    </WidgetCard>
  );
}