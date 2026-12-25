import { render } from '@testing-library/react';
import ParticleField from '../src/components/interactive/ParticleField.jsx';

describe('ParticleField canvas', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('mounts cleanly with aria-hidden="true" and guards missing 2D context in jsdom', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);

    const { container } = render(<ParticleField />);
    const canvas = container.querySelector('canvas');

    expect(canvas).toBeInTheDocument();
    expect(canvas).toHaveAttribute('aria-hidden', 'true');
  });

  it('runs animation loop with 2D context and pauses when prefers-reduced-motion is enabled', () => {
    const mockCtx = {
      setTransform: vi.fn(),
      clearRect: vi.fn(),
      beginPath: vi.fn(),
      arc: vi.fn(),
      fill: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      stroke: vi.fn(),
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 1,
    };
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(mockCtx);
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(1);
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    const { container, unmount } = render(<ParticleField />);
    expect(container.querySelector('canvas')).toHaveAttribute('data-reduced-motion', 'false');
    expect(rafSpy).toHaveBeenCalled();

    unmount();
    expect(cancelSpy).toHaveBeenCalledWith(1);

    rafSpy.mockClear();
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    const reducedRender = render(<ParticleField />);
    expect(reducedRender.container.querySelector('canvas')).toHaveAttribute(
      'data-reduced-motion',
      'true'
    );
    expect(rafSpy).not.toHaveBeenCalled();
  });
});
