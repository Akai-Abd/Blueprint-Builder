'use client';

import { useMemo, useState } from 'react';
import { useBlueprintStore } from '@/stores/blueprintStore';
import type { Blueprint, Option } from '@/types/blueprint';
import type { FilteredOptions } from '@/lib/question';
import OptionCard from '@/components/questions/OptionCard';
import SectionFilterBar, { filterSectionOptions } from '@/components/questions/SectionFilterBar';

interface OptionListSectionProps {
  title: string;
  description: string;
  relevanceNote: string;
  placeholder: string;
  emptyMessage: string;
  groupIcon: string;
  recommendedHeading: string;
  defaultHeading: string;
  matchingHeading: string;
  otherHeading: string;
  getFiltered: (blueprint: Blueprint) => FilteredOptions<Option>;
  getSelectedIds: (blueprint: Blueprint) => string[];
  onToggle: (id: string) => void;
}

/** Shared filterable + collapsible section layout for Features and Integrations. */
export default function OptionListSection({
  title,
  description,
  relevanceNote,
  placeholder,
  emptyMessage,
  groupIcon,
  recommendedHeading,
  defaultHeading,
  matchingHeading,
  otherHeading,
  getFiltered,
  getSelectedIds,
  onToggle,
}: OptionListSectionProps) {
  const blueprint = useBlueprintStore((s) => s.blueprint);
  const selectedIds = getSelectedIds(blueprint);
  const [showOther, setShowOther] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedOnly, setSelectedOnly] = useState(false);

  const { recommended, other } = useMemo(() => getFiltered(blueprint), [getFiltered, blueprint]);

  const hasFilter = query.trim().length > 0 || selectedOnly;
  const filteredRecommended = useMemo(
    () => filterSectionOptions(recommended, query, selectedOnly, selectedIds),
    [recommended, query, selectedOnly, selectedIds],
  );
  const filteredOther = useMemo(
    () => filterSectionOptions(other, query, selectedOnly, selectedIds),
    [other, query, selectedOnly, selectedIds],
  );
  const filteredAll = useMemo(
    () => [...filteredRecommended, ...filteredOther],
    [filteredRecommended, filteredOther],
  );

  const hasProjectType = !!blueprint.basics.projectType;

  return (
    <div className="section animate-fade-in">
      <div className="section__header">
        <h2 className="section__title">{title}</h2>
        <p className="section__description">
          {description}
          {hasProjectType && <> {relevanceNote}</>}
        </p>
      </div>

      <SectionFilterBar
        query={query}
        onQueryChange={setQuery}
        selectedOnly={selectedOnly}
        onSelectedOnlyChange={setSelectedOnly}
        placeholder={placeholder}
        selectedCount={selectedIds.length}
      />

      {hasFilter ? (
        filteredAll.length > 0 ? (
          <div className="section__group">
            <h3 className="section__group-title">
              <span className="section__group-icon">{groupIcon}</span>
              {matchingHeading}
              <span className="section__group-count">{filteredAll.length} shown</span>
            </h3>
            <div className="option-grid">
              {filteredAll.map((option) => (
                <OptionCard
                  key={option.id}
                  option={option}
                  selected={selectedIds.includes(option.id)}
                  onToggle={onToggle}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="section-filter-empty">{emptyMessage}</div>
        )
      ) : (
        <>
          <div className="section__group">
            <h3 className="section__group-title">
              <span className="section__group-icon">{groupIcon}</span>
              {hasProjectType ? recommendedHeading : defaultHeading}
              <span className="section__group-count">{selectedIds.length} selected</span>
            </h3>
            <div className="option-grid">
              {recommended.map((option) => (
                <OptionCard
                  key={option.id}
                  option={option}
                  selected={selectedIds.includes(option.id)}
                  onToggle={onToggle}
                />
              ))}
            </div>
          </div>

          {other.length > 0 && (
            <div className="section__group">
              <button
                className="section__group-toggle"
                onClick={() => setShowOther((prev) => !prev)}
                aria-expanded={showOther}
              >
                <h3 className="section__group-title">
                  <span className="section__group-icon">📦</span>
                  {otherHeading}
                  <span className="section__group-count">{other.length} available</span>
                </h3>
                <span className="section__group-chevron">{showOther ? '▾' : '▸'}</span>
              </button>
              {showOther && (
                <div className="option-grid">
                  {other.map((option) => (
                    <OptionCard
                      key={option.id}
                      option={option}
                      selected={selectedIds.includes(option.id)}
                      onToggle={onToggle}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
