import { Activity, Category } from './types';

const now = new Date().toISOString();

export const mockCategories: Category[] = [
  { id: 'c1', name: 'Weekend', createdAt: now, color: '#60a5fa' },
  { id: 'c2', name: 'Friends', createdAt: now, color: '#34d399' },
  { id: 'c3', name: 'Learning', createdAt: now, color: '#fbbf24' },
];

export const mockActivities: Activity[] = [
  {
    id: 'a1',
    title: 'Try a new ramen spot',
    categoryIds: ['c1'],
    notes: '',
    done: false,
    createdAt: now,
  },
  {
    id: 'a2',
    title: 'Plan a weekend trip',
    categoryIds: ['c1', 'c2'],
    notes: 'Somewhere drivable',
    done: false,
    createdAt: now,
  },
  {
    id: 'a3',
    title: 'Build Activity Wishlist MVP',
    categoryIds: ['c3'],
    notes: 'Focus on performance + types',
    done: true,
    createdAt: now,
  },
];
