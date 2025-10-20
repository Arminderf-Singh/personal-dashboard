import { MusicalNoteIcon } from '@heroicons/react/24/outline';
import { WidgetCard } from '@/components/ui/WidgetCard';

export default function MusicWidget() {
  return (
    <WidgetCard
      title="Music"
      icon={<MusicalNoteIcon className="w-5 h-5" />}
      onConfigure={() => console.log('Configure music')}
      onRemove={() => console.log('Remove widget')}
      footerActions={
        <button className="text-xs bg-pink-500/30 hover:bg-pink-500/40 px-3 py-1 rounded-full transition">
          Play
        </button>
      }
    >
      <div className="h-full flex items-center justify-center text-white/70">
        <p>Music player will appear here</p>
      </div>
    </WidgetCard>
  );
}