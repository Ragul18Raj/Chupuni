import { describe, expect, it } from 'vitest';
import { Course, Question, StudyMaterial } from '../src/models/index.js';
import { CATALOG } from '../src/seed/catalog.js';
import { loadCatalog } from '../src/seed/load.js';
import { validateCatalog } from '../src/seed/validate.js';
import { useTestDatabase } from './helpers.js';

useTestDatabase();

describe('course data', () => {
  it('passes every content rule', () => {
    expect(validateCatalog(CATALOG)).toEqual([]);
  });

  it('has 80 department courses plus the general ones', () => {
    expect(CATALOG.filter(c => c.department !== 'GEN')).toHaveLength(80);
    expect(CATALOG.filter(c => c.department === 'GEN')).toHaveLength(6);
  });

  it('catches broken data', () => {
    const broken = structuredClone(CATALOG.slice(0, 1));
    broken[0].materials = broken[0].materials.slice(0, 2);
    broken[0].questions[0].answerIndex = 7;
    const problems = validateCatalog(broken).join('\n');
    expect(problems).toMatch(/has 2 materials/);
    expect(problems).toMatch(/answer must be 0–3/);
  });

  it('loads into the database, and loading twice changes nothing', async () => {
    const sample = CATALOG.filter((_, i) => i % 20 === 0);
    await loadCatalog(sample);
    const count = async () => [await Course.countDocuments(), await StudyMaterial.countDocuments(), await Question.countDocuments()];
    const first = await count();
    await loadCatalog(sample);
    expect(await count()).toEqual(first);
    expect(first[0]).toBe(sample.length);
  });
});
