'use client';

import { useBlueprintStore } from '@/stores/blueprintStore';
import { getFilteredIntegrations } from '@/lib/question';
import OptionListSection from '@/components/sections/OptionListSection';

export default function IntegrationsSection() {
  const toggleIntegration = useBlueprintStore((s) => s.toggleIntegration);

  return (
    <OptionListSection
      title="Integrations"
      description="Connect third-party services and APIs. These integrations will be documented in your architecture overview and deployment guide."
      relevanceNote="Integrations are sorted by relevance to your project type."
      placeholder="Search integrations (e.g., Stripe, Resend, OpenAI)…"
      emptyMessage="No matching integrations found."
      groupIcon="🔗"
      recommendedHeading="Recommended Services"
      defaultHeading="Third-Party Services"
      matchingHeading="Matching Integrations"
      otherHeading="Other Integrations"
      getFiltered={getFilteredIntegrations}
      getSelectedIds={(bp) => bp.integrations.selected}
      onToggle={toggleIntegration}
    />
  );
}
