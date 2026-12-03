import { describe, it, expect } from 'vitest';
import { createEmptyBlueprint, ProjectType } from '@/types/blueprint';
import { validateBlueprint } from '@/lib/validation';
import { BLUEPRINT_PRESETS } from '@/data/presets';

describe('validationEngine', () => {
  it('reports errors for empty blueprint', () => {
    const bp = createEmptyBlueprint();
    const results = validateBlueprint(bp);
    const errors = results.filter((r) => r.severity === 'error');
    expect(errors.length).toBeGreaterThan(0);
    const nameError = errors.find((e) => e.field === 'name' || e.message.toLowerCase().includes('name'));
    expect(nameError).toBeDefined();
  });

  it('reduces errors when required fields are filled', () => {
    const bp = createEmptyBlueprint();
    bp.basics.name = 'Test Project';
    bp.basics.projectType = ProjectType.WebApp;
    const results = validateBlueprint(bp);
    const errors = results.filter((r) => r.severity === 'error');
    const nameError = errors.find((e) => e.field === 'name');
    expect(nameError).toBeUndefined();
  });

  it('does not warn about missing frontend for API, CLI, mobile, or starter presets', () => {
    for (const type of [ProjectType.API, ProjectType.CLI, ProjectType.Android, ProjectType.iOS]) {
      const bp = createEmptyBlueprint();
      bp.basics.name = 'Service';
      bp.basics.projectType = type;
      bp.technology.backend = ['go'];
      const ids = validateBlueprint(bp).map((r) => r.id);
      expect(ids).not.toContain('missing-frontend');
    }

    for (const preset of BLUEPRINT_PRESETS) {
      const ids = validateBlueprint(preset.build()).map((r) => r.id);
      expect(ids).not.toContain('missing-frontend');
    }
  });

  it('warns about missing database for API backend and accepts Paddle/Lemon Squeezy for payments', () => {
    const bp = createEmptyBlueprint();
    bp.basics.name = 'API';
    bp.basics.projectType = ProjectType.API;
    bp.technology.backend = ['python'];
    bp.features.selected = ['payments'];
    bp.integrations.selected = ['paddle'];

    const ids = validateBlueprint(bp).map((r) => r.id);
    expect(ids).toContain('missing-database');
    expect(ids).not.toContain('payments-no-provider');
  });
});
