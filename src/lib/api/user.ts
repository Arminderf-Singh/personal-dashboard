import { createClient } from '@/lib/supabase/client';
import { WidgetConfig } from '@/types/widgets';
import { v4 as uuidv4 } from 'uuid';

// Function to initialize default widgets for new users
export const initializeDefaultWidgets = async (userId: string): Promise<WidgetConfig[]> => {
  try {
    const supabase = createClient();
    
    // Default widgets with UUIDs
    const defaultWidgets = [
      {
        id: uuidv4(),
        type: 'todo',
        title: 'To-Do List',
        config: {},
        layout: { 
          i: uuidv4(), 
          x: 0, y: 0, w: 4, h: 6 
        }
      },
      {
        id: uuidv4(),
        type: 'calendar', 
        title: 'Calendar',
        config: {},
        layout: { 
          i: uuidv4(), 
          x: 4, y: 0, w: 4, h: 6 
        }
      },
      {
        id: uuidv4(),
        type: 'finance',
        title: 'Finance', 
        config: {},
        layout: { 
          i: uuidv4(), 
          x: 8, y: 0, w: 4, h: 6 
        }
      }
    ];

    // Insert into database
    const { error } = await supabase
      .from('user_widgets')
      .insert(
        defaultWidgets.map(widget => ({
          user_id: userId,
          widget_config: widget
        }))
      );

    if (error) {
      console.error('Error initializing default widgets:', error);
      return [];
    }

    return defaultWidgets;
  } catch (error) {
    console.error('Unexpected error initializing widgets:', error);
    return [];
  }
};

// Function to migrate existing widgets that use "position" to "layout"
export const migrateWidgets = async (userId: string): Promise<WidgetConfig[]> => {
  try {
    const supabase = createClient();
    
    const { data: existingWidgets, error } = await supabase
      .from('user_widgets')
      .select('*')
      .eq('user_id', userId);

    if (error) return [];

    const migratedWidgets = existingWidgets.map((widget: any) => {
      const config = widget.widget_config;
      
      // Use database row ID as the unique identifier
      if (!config.layout) {
        config.layout = {
          i: widget.id, // Use the database row ID
          x: config.position?.x || 0,
          y: config.position?.y || 0,
          w: config.position?.w || 4,
          h: config.position?.h || 6
        };
        delete config.position;
      }
      
      // Ensure ID matches layout.i
      config.id = widget.id;
      config.layout.i = widget.id;
      
      return {
        ...widget,
        widget_config: config
      };
    });

    // Update database
    for (const widget of migratedWidgets) {
      await supabase
        .from('user_widgets')
        .update({ widget_config: widget.widget_config })
        .eq('id', widget.id);
    }

    return migratedWidgets.map(w => w.widget_config);
  } catch (error) {
    console.error('Unexpected error migrating widgets:', error);
    return [];
  }
};

// Function to debug database issues
export const debugDatabase = async (userId: string) => {
  try {
    const supabase = createClient();
    
    // Check if table exists
    const { data: tableInfo, error: tableError } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_name', 'user_widgets')
      .eq('table_schema', 'public');

    console.log('Table exists check:', tableInfo, tableError);
    
    // Check if user has any widgets
    const { data: userWidgets, error: widgetsError } = await supabase
      .from('user_widgets')
      .select('*')
      .eq('user_id', userId);

    console.log('User widgets check:', userWidgets, widgetsError);
    
    // Check RLS policies
    const { data: policies, error: policiesError } = await supabase
      .from('information_schema.table_privileges')
      .select('*')
      .eq('table_name', 'user_widgets');

    console.log('Table policies check:', policies, policiesError);
    
    return { tableInfo, userWidgets, policies };
  } catch (error) {
    console.error('Debug error:', error);
    return { error };
  }
};

// Main function to get widgets for a user
export const getWidgets = async (userId: string): Promise<WidgetConfig[]> => {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('user_widgets')
      .select('*')
      .eq('user_id', userId);

    if (error) return [];
    if (!data || data.length === 0) return await initializeDefaultWidgets(userId);
    
    const widgetConfigs = data.map(item => item.widget_config);
    
    // Enhanced duplicate detection and fixing
    const ids = new Map();
    const fixedWidgets = widgetConfigs.map(widget => {
      if (!widget.layout) {
        widget.layout = {
          i: `widget-${Math.random().toString(36).substr(2, 9)}`,
          x: 0, y: 0, w: 4, h: 6
        };
      }
      
      // Check for duplicates and fix
      if (ids.has(widget.layout.i)) {
        const originalId = widget.layout.i;
        widget.layout.i = `${originalId}-${Math.random().toString(36).substr(2, 6)}`;
        widget.id = widget.layout.i; // Also update the main ID
        console.log(`Fixed duplicate ID: ${originalId} -> ${widget.layout.i}`);
      }
      
      ids.set(widget.layout.i, true);
      return widget;
    });

    return fixedWidgets;
  } catch (error) {
    console.error('Unexpected error in getWidgets:', error);
    return [];
  }
};