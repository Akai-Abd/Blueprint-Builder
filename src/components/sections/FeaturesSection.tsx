'use client';

import { useBlueprintStore } from '@/stores/blueprintStore';
import { getFilteredFeatures } from '@/lib/question';
import OptionListSection from '@/components/sections/OptionListSection';

export default function FeaturesSection() {
  const toggleFeature = useBlueprintStore((s) => s.toggleFeature);

  return (
    <OptionListSection
      title="Features"
      description="Select the features your project needs. Each feature will be included in your generated documentation with user stories and acceptance criteria."
      relevanceNote="Features are sorted by relevance to your project type."
      placeholder="Search features (e.g., Auth, Billing, Search)…"
      emptyMessage="No matching features found."
      groupIcon="✨"
      recommendedHeading="Recommended Features"
      defaultHeading="Available Features"
      matchingHeading="Matching Features"
      otherHeading="Other Features"
      getFiltered={getFilteredFeatures}
      getSelectedIds={(bp) => bp.features.selected}
      onToggle={toggleFeature}
    />
  );
}
