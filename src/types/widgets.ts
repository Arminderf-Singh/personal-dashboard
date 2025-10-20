export interface WidgetConfig {
  id: string;
  type: string;
  title: string;
  config: Record<string, any>;
  layout: {
    i: string;  // Widget ID
    x: number;  // Horizontal position
    y: number;  // Vertical position  
    w: number;  // Width
    h: number;  // Height
  };
  // Optional position property for backward compatibility
  position?: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
}