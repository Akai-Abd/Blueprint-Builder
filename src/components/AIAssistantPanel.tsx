'use client';

import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { useBlueprintStore } from '@/stores/blueprintStore';
import {
  extractOptionActions,
  getAssistantReply,
  getContextualGreeting,
  isOptionActionSelected,
  QUICK_ACTIONS,
  type AssistantMessage,
  type OptionAction,
  type QuickAction,
} from '@/lib/aiAssistant';
import { generateRecommendations } from '@/lib/recommendation';
import { useDebouncedBlueprint } from '@/hooks/useDebouncedBlueprint';
import AISettingsControl, {
  AIModeBadge,
  useAISettings,
} from '@/components/AISettingsControl';

interface AIAssistantPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AIAssistantPanel({ isOpen, onClose }: AIAssistantPanelProps) {
  const activeSection = useBlueprintStore((s) => s.blueprint.activeSection);
  const liveBlueprint = useBlueprintStore((s) => s.blueprint);
  const toggleTechnology = useBlueprintStore((s) => s.toggleTechnology);
  const toggleFeature = useBlueprintStore((s) => s.toggleFeature);
  const toggleIntegration = useBlueprintStore((s) => s.toggleIntegration);
  const toggleQuality = useBlueprintStore((s) => s.toggleQuality);
  const blueprint = useDebouncedBlueprint();
  const aiSettings = useAISettings();

  const [prevSection, setPrevSection] = useState(activeSection);
  const [showSettings, setShowSettings] = useState(false);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);
  const [messages, setMessages] = useState<AssistantMessage[]>(() => [
    {
      id: 'initial-greeting',
      role: 'assistant',
      content: getContextualGreeting(activeSection),
      timestamp: 0,
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  if (isOpen && activeSection !== prevSection) {
    setPrevSection(activeSection);
    setMessages((prev) => [
      ...prev,
      {
        id: `greeting-${activeSection}-${prev.length}`,
        role: 'assistant',
        content: getContextualGreeting(activeSection),
        timestamp: 0,
      },
    ]);
  }

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Focus input when opened
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 300);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const sendMessage = useCallback(
    async (text: string | QuickAction, isQuickAction = false) => {
      if (!text.trim()) return;

      const history = messages
        .filter(
          (m) =>
            !m.id.startsWith('greeting-') &&
            !m.id.startsWith('error-') &&
            m.id !== 'initial-greeting',
        )
        .map((m) => ({ role: m.role, content: m.content }));

      // Add user message (for freeform only)
      if (!isQuickAction) {
        setMessages((prev) => [
          ...prev,
          {
            id: `user-${Date.now()}`,
            role: 'user',
            content: text,
            timestamp: Date.now(),
          },
        ]);
      } else {
        // Show the quick action label as user message
        const action = QUICK_ACTIONS.find((a) => a.id === text);
        setMessages((prev) => [
          ...prev,
          {
            id: `user-${Date.now()}`,
            role: 'user',
            content: `${action?.icon ?? '💬'} ${action?.label ?? text}`,
            timestamp: Date.now(),
          },
        ]);
      }

      setInput('');
      setIsTyping(true);
      setFallbackNotice(null);

      try {
        const reply = await getAssistantReply(
          text as QuickAction,
          blueprint,
          activeSection,
          aiSettings.apiKey,
          aiSettings.provider,
          aiSettings.modelId,
          history,
        );
        if (reply.fallbackReason) {
          setFallbackNotice(
            `Live AI failed (${reply.fallbackReason}) — answered using local advisor.`,
          );
        }
        const shouldExtractActions =
          !isQuickAction || (text !== 'estimate-complexity' && text !== 'explain-section');
        const suggestedActions = shouldExtractActions
          ? extractOptionActions(reply.content).filter(
              (action) => !isOptionActionSelected(liveBlueprint, action),
            )
          : [];
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: 'assistant',
            content: reply.content,
            timestamp: Date.now(),
            actions: suggestedActions.length > 0 ? suggestedActions : undefined,
          },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `error-${Date.now()}`,
            role: 'assistant',
            content: 'Sorry, I encountered an issue. Please try again.',
            timestamp: Date.now(),
          },
        ]);
      } finally {
        setIsTyping(false);
      }
    },
    [blueprint, liveBlueprint, activeSection, messages, aiSettings],
  );

  const handleToggleSuggestedAction = useCallback(
    (action: OptionAction) => {
      switch (action.kind) {
        case 'technology':
          toggleTechnology(action.category, action.id);
          break;
        case 'feature':
          toggleFeature(action.id);
          break;
        case 'integration':
          toggleIntegration(action.id);
          break;
        case 'quality':
          toggleQuality(action.category, action.id);
          break;
      }
    },
    [toggleTechnology, toggleFeature, toggleIntegration, toggleQuality],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      sendMessage(input);
    }
  };

  // Recommendation count for badge
  const recCount = useMemo(() => generateRecommendations(blueprint).length, [blueprint]);

  if (!isOpen) return null;

  return (
    <>
      <div className="ai-panel__overlay" onClick={onClose} />
      <div className="ai-panel">
        {/* Header */}
        <div className="ai-panel__header">
          <div className="ai-panel__header-left">
            <div className="ai-panel__avatar">✨</div>
            <div>
              <h3 className="ai-panel__title">AI Assistant</h3>
              <span className="ai-panel__status">
                <AIModeBadge settings={aiSettings} />
                {recCount > 0 && (
                  <button 
                    className="ai-panel__rec-count"
                    onClick={() => sendMessage('whats-missing', true)}
                    disabled={isTyping}
                    title="View suggestions"
                  >
                    {recCount} suggestions
                  </button>
                )}
              </span>
            </div>
          </div>
          <div className="ai-panel__header-actions">
            <button
              type="button"
              className={`ai-panel__settings-btn ${showSettings ? 'ai-panel__settings-btn--active' : ''}`}
              onClick={() => setShowSettings((prev) => !prev)}
              aria-expanded={showSettings}
              aria-label="Configure AI provider settings"
              title="Configure AI provider & API key"
            >
              ⚙️
            </button>
            <button className="ai-panel__close" onClick={onClose} aria-label="Close assistant">
              ✕
            </button>
          </div>
        </div>

        {showSettings && (
          <div className="ai-panel__settings-drawer">
            <AISettingsControl settings={aiSettings} compact />
          </div>
        )}

        {fallbackNotice && (
          <div className="ai-panel__notice" role="status">
            <span>⚠️ {fallbackNotice}</span>
            <button
              type="button"
              onClick={() => setFallbackNotice(null)}
              aria-label="Dismiss notice"
            >
              ✕
            </button>
          </div>
        )}

        {/* Messages */}
        <div className="ai-panel__messages">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`ai-msg ai-msg--${msg.role}`}
            >
              {msg.role === 'assistant' && (
                <div className="ai-msg__avatar">✨</div>
              )}
              <div className="ai-msg__bubble">
                <MessageContent content={msg.content} />
                {msg.actions && msg.actions.length > 0 && (
                  <div className="ai-msg__actions">
                    {msg.actions.map((action) => {
                      const added = isOptionActionSelected(liveBlueprint, action);
                      return (
                        <button
                          key={`${action.kind}:${action.id}`}
                          type="button"
                          className={`ai-msg__action-chip ${
                            added ? 'ai-msg__action-chip--added' : ''
                          }`}
                          onClick={() => handleToggleSuggestedAction(action)}
                          title={added ? 'Click to remove from blueprint' : `Add ${action.name} to blueprint`}
                        >
                          <span>{added ? '✓' : '+'}</span>
                          <span>{action.icon ? `${action.icon} ` : ''}{action.name}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="ai-msg ai-msg--assistant">
              <div className="ai-msg__avatar">✨</div>
              <div className="ai-msg__bubble ai-msg__bubble--typing">
                <div className="typing-indicator">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        <div className="ai-panel__quick-actions">
          {QUICK_ACTIONS.map((action) => (
            <button
              key={action.id}
              className="ai-quick-btn"
              onClick={() => sendMessage(action.id, true)}
              disabled={isTyping}
            >
              <span>{action.icon}</span>
              <span>{action.label}</span>
            </button>
          ))}
        </div>

        {/* Input */}
        <form className="ai-panel__input-area" onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="text"
            className="ai-panel__input"
            placeholder="Ask about technologies, architecture..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isTyping}
          />
          <button
            type="submit"
            className="ai-panel__send"
            disabled={!input.trim() || isTyping}
            aria-label="Send message"
          >
            ➤
          </button>
        </form>
      </div>
    </>
  );
}

// ─── Simple Markdown-like Renderer ───────────────────────────────────

function MessageContent({ content }: { content: string }) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let inTable = false;
  let tableRows: string[][] = [];
  let inCodeBlock = false;
  let codeLines: string[] = [];

  const flushTable = () => {
    if (tableRows.length > 0) {
      const hasSeparator =
        tableRows.length > 1 &&
        tableRows[1].every((cell) => /^[\s:-]+$/.test(cell.trim()));
      const bodyRows = hasSeparator ? tableRows.slice(2) : tableRows.slice(1);
      elements.push(
        <table key={`table-${elements.length}`} className="ai-msg__table">
          <thead>
            <tr>
              {tableRows[0].map((cell, i) => (
                <th key={i}>{renderInline(cell.trim())}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bodyRows.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td key={ci}>{renderInline(cell.trim())}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>,
      );
      tableRows = [];
    }
    inTable = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Fenced code blocks
    if (line.trimStart().startsWith('```')) {
      if (inTable) flushTable();
      if (inCodeBlock) {
        elements.push(
          <pre key={`code-${i}`} className="ai-msg__code">
            <code>{codeLines.join('\n')}</code>
          </pre>,
        );
        codeLines = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    // Table detection
    if (line.startsWith('|')) {
      inTable = true;
      const rawCells = line.split('|');
      const cells = rawCells.slice(
        line.startsWith('|') ? 1 : 0,
        line.endsWith('|') ? -1 : undefined,
      );
      tableRows.push(cells);
      continue;
    } else if (inTable) {
      flushTable();
    }

    // Headers
    if (line.startsWith('### ')) {
      elements.push(
        <h5 key={i} className="ai-msg__heading">
          {renderInline(line.slice(4))}
        </h5>,
      );
    } else if (line.startsWith('## ')) {
      elements.push(
        <h4 key={i} className="ai-msg__heading">
          {renderInline(line.slice(3))}
        </h4>,
      );
    } else if (line.startsWith('# ')) {
      elements.push(
        <h3 key={i} className="ai-msg__heading">
          {renderInline(line.slice(2))}
        </h3>,
      );
    } else if (line.startsWith('  • ') || line.startsWith('  - ')) {
      elements.push(
        <div key={i} className="ai-msg__list-item ai-msg__list-item--nested">
          {renderInline(line.slice(4))}
        </div>,
      );
    } else if (line.startsWith('- ') || line.startsWith('• ')) {
      elements.push(
        <div key={i} className="ai-msg__list-item">
          {renderInline(line.slice(2))}
        </div>,
      );
    } else if (line.startsWith('> ')) {
      elements.push(
        <blockquote key={i} className="ai-msg__quote">
          {renderInline(line.slice(2))}
        </blockquote>,
      );
    } else if (line.trim() === '') {
      elements.push(<div key={i} className="ai-msg__spacer" />);
    } else {
      elements.push(
        <p key={i} className="ai-msg__text">
          {renderInline(line)}
        </p>,
      );
    }
  }

  if (inCodeBlock && codeLines.length > 0) {
    elements.push(
      <pre key="code-end" className="ai-msg__code">
        <code>{codeLines.join('\n')}</code>
      </pre>,
    );
  }
  if (inTable) flushTable();

  return <>{elements}</>;
}

/** Render bold and inline code formatting within a line */
function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i}>{part.slice(1, -1)}</code>;
    }
    return part;
  });
}
