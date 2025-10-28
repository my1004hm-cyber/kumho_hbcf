// FIX: Import React to use React.ComponentType. This resolves the "Cannot find namespace 'React'" errors.
import React from 'react';

export interface Performance {
  category: string;
  title: string;
  artists: string[];
  icon: React.ComponentType<{ className?: string }>;
}

export interface Activity {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface FestivalZone {
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface ScheduleEvent {
  time: string;
  title: string;
  location: string;
}