import type { Image } from '@/entities/image.ts';

type Entity = Image[] | undefined;

/**
 * Finds the image associated with the specified entity ID.
 *
 * @param arrImgs Images to search through, if available.
 * @param id ID of the entity whose image should be retrieved.
 * @returns The matching image, or `undefined` if the images are unavailable
 * or no image matches the entity ID.
 */
export const getEntityImage = (arrImgs: Entity, id: number) =>
  arrImgs?.find(({ entityId }) => entityId === id);
