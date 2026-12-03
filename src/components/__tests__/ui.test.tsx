import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BuilderSectionId, ProjectType } from '@/types/blueprint';
import { useBlueprintStore } from '@/stores/blueprintStore';
import BuilderLayout from '@/components/layout/BuilderLayout';
import GenerationScreen from '@/components/GenerationScreen';
import RightSummaryPanel from '@/components/layout/RightSummaryPanel';
import AIAssistantPanel from '@/components/AIAssistantPanel';

const mockPush = vi.fn();
const mockReplace = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
  }),
}));

vi.mock('next/image', () => ({
  default: (props: Record<string, unknown>) => {
    const { alt } = props as { alt?: string };
    return <span role="img" aria-label={alt ?? ''} />;
  },
}));

describe('Builder UI Regressions', () => {
  beforeEach(() => {
    localStorage.clear();
    useBlueprintStore.getState().resetBlueprint();
    vi.clearAllMocks();

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    });

    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns from Review screen to Builder when clicking a section in LeftNavigation', () => {
    const store = useBlueprintStore.getState();
    store.setProjectName('NavTest');
    store.setProjectType(ProjectType.WebApp);
    store.setActiveSection(BuilderSectionId.Quality);

    render(<BuilderLayout />);

    fireEvent.click(screen.getByRole('button', { name: /Review and generate blueprint/i }));
    expect(screen.getByText('Review Your Blueprint')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Features —/i }));
    expect(screen.queryByText('Review Your Blueprint')).toBeNull();
    expect(useBlueprintStore.getState().blueprint.activeSection).toBe(BuilderSectionId.Features);
  });

  it('generates offline templates with a single probe and no warning banner when fetch rejects without an API key', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));
    const store = useBlueprintStore.getState();
    store.setProjectName('OfflineApp');
    store.setProjectType(ProjectType.WebApp);

    render(<GenerationScreen onBack={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: /Generate Templates/i }));

    await waitFor(() => {
      expect(screen.getByText('📄 Documents')).toBeTruthy();
    });

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('displays formatted human-readable names in RightSummaryPanel', () => {
    const store = useBlueprintStore.getState();
    store.setProjectName('ReadableApp');
    store.setCategory('developer-tool');
    store.setIndustry('real-estate');
    store.toggleTechnology('frontend', 'nextjs');
    store.toggleFeature('user-profiles');

    render(<RightSummaryPanel />);

    expect(screen.getByText('Developer Tool')).toBeTruthy();
    expect(screen.getByText('Real Estate')).toBeTruthy();
    expect(screen.getByText('Next.js')).toBeTruthy();
    expect(screen.getByText('User Profiles')).toBeTruthy();
  });

  it('renders fenced code blocks safely inside AIAssistantPanel without turning comments into headings', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          text: 'Here is a command:\n\n```bash\n# Install dependencies\nnpm install\n```',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );
    localStorage.setItem('blueprint_google_api_key', 'test-key');

    render(<AIAssistantPanel isOpen onClose={vi.fn()} />);

    const input = screen.getByPlaceholderText(/Ask about technologies/i);
    fireEvent.change(input, { target: { value: 'How do I install?' } });
    fireEvent.submit(input.closest('form')!);

    await waitFor(() => {
      expect(screen.getByText(/# Install dependencies/)).toBeTruthy();
    });

    const codeEl = screen.getByText(/# Install dependencies/);
    expect(codeEl.tagName.toLowerCase()).toBe('code');
  });
});
