import type { ImageEntityType } from '@/types/enums.ts';

export interface Image {
  id: number;
  entityType: ImageEntityType;
  entityId: number;
  url: string;
  storageKey: string;
  createdAt: string;
  updatedAt: string;
}

export type ImageSummary = Omit<Image, 'createdAt' | 'updatedAt'>;
