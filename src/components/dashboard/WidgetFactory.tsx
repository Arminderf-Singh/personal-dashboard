import { WidgetConfig } from '@/types/widgets';
import TodoWidget from './TodoWidget';
import CalendarWidget from './CalendarWidget';
import FinanceWidget from './FinanceWidget';
import GoalsWidget from './GoalsWidget';
import MediaWidget from './MediaWidget';
import MusicWidget from './MusicWidget';

interface WidgetFactoryProps {
  widget: WidgetConfig;
  userId: string;
}

export default function WidgetFactory({ widget, userId }: WidgetFactoryProps) {
  switch (widget.type) {
    case 'todo':
      return <TodoWidget widget={widget} userId={userId} />;
    case 'calendar':
      return <CalendarWidget widget={widget} userId={userId} />;
    case 'finance':
      return <FinanceWidget widget={widget} userId={userId} />;
    case 'goals':
      return <GoalsWidget widget={widget} userId={userId} />;
    case 'media':
      return <MediaWidget widget={widget} userId={userId} />;
    case 'music':
      return <MusicWidget widget={widget} userId={userId} />;
    default:
      return (
        <div className="widget-placeholder p-4 text-center">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{widget.title}</h3>
          <p className="text-gray-600">Widget type "{widget.type}" is coming soon!</p>
        </div>
      );
  }
}