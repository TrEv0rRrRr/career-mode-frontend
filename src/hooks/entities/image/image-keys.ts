import type { ImageEntityType } from '@/types/enums.ts';

export const imageKeys = {
  all: ['images'] as const,

  detail: (entityType: ImageEntityType) =>
    [...imageKeys.all, entityType] as const,
};
