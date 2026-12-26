import { Concept, CategoryId } from '../../types';
import { DONANIM_CONCEPTS } from './donanim';
import { YAZILIM_CONCEPTS } from './yazilim';
import { WEB_CONCEPTS } from './web';
import { VERITABANI_CONCEPTS } from './veritabani';
import { SUNUCU_DEVOPS_CONCEPTS } from './sunucuDevops';
import { MIMARI_CONCEPTS } from './mimari';
import { MOBIL_CONCEPTS } from './mobil';
import { YAPAY_ZEKA_CONCEPTS } from './yapayZeka';
import { TEST_GUVENLIK_CONCEPTS } from './testGuvenlik';

export const ALL_CONCEPTS: Concept[] = [
  ...DONANIM_CONCEPTS,
  ...YAZILIM_CONCEPTS,
  ...WEB_CONCEPTS,
  ...VERITABANI_CONCEPTS,
  ...SUNUCU_DEVOPS_CONCEPTS,
  ...MIMARI_CONCEPTS,
  ...MOBIL_CONCEPTS,
  ...YAPAY_ZEKA_CONCEPTS,
  ...TEST_GUVENLIK_CONCEPTS,
].sort((a, b) => a.order - b.order);

export const CONCEPT_MAP: Record<string, Concept> = Object.fromEntries(
  ALL_CONCEPTS.map((c) => [c.id, c])
);

export function getConceptById(id: string): Concept | undefined {
  return CONCEPT_MAP[id];
}

export function getConceptsByCategory(categoryId: CategoryId): Concept[] {
  return ALL_CONCEPTS.filter((c) => c.category === categoryId);
}

export function getRelatedConcepts(concept: Concept): Concept[] {
  return concept.relatedIds
    .map((id) => CONCEPT_MAP[id])
    .filter((c): c is Concept => Boolean(c));
}
