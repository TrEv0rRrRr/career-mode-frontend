import type { Entity } from '@/types/entity.ts';

interface EntityDetailsPage {
  entity: Entity;
}

const EntityDetailsPage = ({ entity }: EntityDetailsPage) => {
  return <div>EntityDetailsPage</div>;
};

export default EntityDetailsPage;
