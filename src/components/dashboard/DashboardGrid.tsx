'use client';

import { useState, useEffect, useMemo } from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout';
import { WidgetConfig } from '@/types/widgets';
import WidgetFactory from './WidgetFactory';
import '/node_modules/react-grid-layout/css/styles.css';
import '/node_modules/react-resizable/css/styles.css';

const ResponsiveGrid = WidthProvider(Responsive);

interface DashboardGridProps {
  initialWidgets: WidgetConfig[];
  userId: string;
}

export default function DashboardGrid({ initialWidgets, userId }: DashboardGridProps) {
  const [widgets, setWidgets] = useState<WidgetConfig[]>([]);
  const [mounted, setMounted] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    console.log('DashboardGrid received widgets:', initialWidgets);
    
    // Ensure all widgets have proper layout properties
    const validatedWidgets = initialWidgets.map((widget, index) => {
      if (!widget.layout) {
        return {
          ...widget,
          layout: {
            i: widget.id || `widget-${index}-${Math.random().toString(36).substr(2, 9)}`,
            x: 0,
            y: 0,
            w: 4,
            h: 6
          }
        };
      }
      
      // Ensure all layout properties exist
      const layout = { ...widget.layout };
      if (!layout.i) layout.i = widget.id || `widget-${index}-${Math.random().toString(36).substr(2, 9)}`;
      if (layout.x === undefined) layout.x = 0;
      if (layout.y === undefined) layout.y = 0;
      if (layout.w === undefined) layout.w = 4;
      if (layout.h === undefined) layout.h = 6;
      
      return {
        ...widget,
        layout
      };
    });
    
    setWidgets(validatedWidgets);
    setMounted(true);
  }, [initialWidgets]);

  // Memoize layouts to prevent unnecessary re-renders
  const layouts = useMemo(() => {
    return { lg: widgets.map(w => w.layout) };
  }, [widgets]);

  // Memoize grid children to prevent unnecessary re-renders
  const gridChildren = useMemo(() => {
    return widgets.map(widget => (
      <div key={widget.layout.i} className="widget-container">
        <div className="widget-header">
          <h3 className="widget-title">{widget.title}</h3>
          <div className="widget-actions">
            <button className="widget-action-btn" onClick={() => console.log('Settings')}>⚙️</button>
            <button className="widget-action-btn" onClick={() => console.log('Remove')}>✕</button>
          </div>
        </div>
        <div className="widget-content">
          <WidgetFactory widget={widget} userId={userId} />
        </div>
      </div>
    ));
  }, [widgets, userId]);

  const onLayoutChange = (layout: any) => {
    // Update widget layouts when user moves/resizes them
    const updatedWidgets = widgets.map(widget => {
      const newLayout = layout.find((l: any) => l.i === widget.layout.i);
      if (newLayout) {
        return {
          ...widget,
          layout: newLayout
        };
      }
      return widget;
    });
    
    setWidgets(updatedWidgets);
    
    // TODO: Save updated layouts to database
  };

  if (!mounted) {
    return <div className="grid-loading">Initializing grid...</div>;
  }

  if (widgets.length === 0) {
    return <div className="no-widgets">No widgets to display</div>;
  }

  return (
    <div className="dashboard-grid-container">
      <div className="grid-controls">
        <button 
          className={`edit-toggle-btn ${isEditing ? 'active' : ''}`}
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? 'Save Layout' : 'Edit Layout'}
        </button>
      </div>
      
      <ResponsiveGrid
        className="layout"
        layouts={layouts}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        rowHeight={100}
        onLayoutChange={onLayoutChange}
        isDraggable={isEditing}
        isResizable={isEditing}
      >
        {gridChildren}
      </ResponsiveGrid>
    </div>
  );
}