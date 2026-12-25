import type { ImageEntityType } from '@/types/enums.ts';

export const imageKeys = {
  all: ['images'] as const,

  byType: (entityType: ImageEntityType) =>
    [...imageKeys.all, entityType] as const,

  byId: (id: number, entityType: ImageEntityType) =>
    [...imageKeys.byType(entityType), id] as const,
};
