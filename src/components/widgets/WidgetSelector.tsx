'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { WidgetConfig } from '@/types/widgets';

interface WidgetSelectorProps {
  userId: string;
  onComplete: () => void;
}

const availableWidgets = [
  {
    id: 'todo',
    type: 'todo',
    title: 'To-Do List',
    description: 'Manage your tasks and to-do items',
    icon: '✓',
    defaultConfig: {}
  },
  {
    id: 'calendar',
    type: 'calendar', 
    title: 'Calendar',
    description: 'View your schedule and events',
    icon: '📅',
    defaultConfig: {}
  },
  {
    id: 'finance',
    type: 'finance',
    title: 'Finance', 
    description: 'Track your expenses and budget',
    icon: '💰',
    defaultConfig: {}
  },
  {
    id: 'goals',
    type: 'goals',
    title: 'Goals', 
    description: 'Set and track your personal goals',
    icon: '🎯',
    defaultConfig: {}
  },
  {
    id: 'media',
    type: 'media',
    title: 'Media', 
    description: 'Your favorite videos and content',
    icon: '🎬',
    defaultConfig: {}
  },
  {
    id: 'music',
    type: 'music',
    title: 'Music', 
    description: 'Your music playlist and recommendations',
    icon: '🎵',
    defaultConfig: {}
  }
];

export default function WidgetSelector({ userId, onComplete }: WidgetSelectorProps) {
  const [selectedWidgets, setSelectedWidgets] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClient();

  const toggleWidget = (widgetId: string) => {
    if (selectedWidgets.includes(widgetId)) {
      setSelectedWidgets(selectedWidgets.filter(id => id !== widgetId));
    } else {
      setSelectedWidgets([...selectedWidgets, widgetId]);
    }
  };

  const saveWidgets = async () => {
    if (selectedWidgets.length < 3) {
      alert('Please select at least 3 widgets');
      return;
    }

    setIsLoading(true);
    
    try {
      const widgetsToSave: WidgetConfig[] = selectedWidgets.map((widgetId, index) => {
        const widgetDef = availableWidgets.find(w => w.id === widgetId);
        return {
          id: `${widgetId}-${Date.now()}`,
          type: widgetDef!.type,
          title: widgetDef!.title,
          config: widgetDef!.defaultConfig,
          layout: {
            i: `${widgetId}-${Date.now()}`,
            x: (index % 3) * 4,
            y: Math.floor(index / 3) * 6,
            w: 4,
            h: 6
          }
        };
      });

      
      const { error } = await supabase
        .from('user_widgets')
        .insert(
          widgetsToSave.map(widget => ({
            user_id: userId,
            widget_config: widget
          }))
        );

      if (error) {
        console.error('Error saving widgets:', error);
        alert('Error saving widgets. Please try again.');
        return;
      }

      onComplete();
    } catch (error) {
      console.error('Unexpected error:', error);
      alert('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="widget-selector-overlay">
      <div className="widget-selector-modal">
        <h2>Customize Your Dashboard</h2>
        <p>Select at least 3 widgets to get started. You can always change these later.</p>
        
        <div className="widget-options">
          {availableWidgets.map(widget => (
            <div 
              key={widget.id}
              className={`widget-option ${selectedWidgets.includes(widget.id) ? 'selected' : ''}`}
              onClick={() => toggleWidget(widget.id)}
            >
              <div className="widget-icon">{widget.icon}</div>
              <h3>{widget.title}</h3>
              <p>{widget.description}</p>
            </div>
          ))}
        </div>
        
        <div className="selector-actions">
          <span className="selected-count">
            {selectedWidgets.length} of 3+ selected
          </span>
          <button 
            onClick={saveWidgets}
            disabled={selectedWidgets.length < 3 || isLoading}
            className="save-widgets-btn"
          >
            {isLoading ? 'Saving...' : 'Save & Continue'}
          </button>
        </div>
      </div>
    </div>
  );
}