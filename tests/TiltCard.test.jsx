import { fireEvent, render, screen } from '@testing-library/react';
import TiltCard from '../src/components/interactive/TiltCard.jsx';

describe('TiltCard interactive wrapper', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('applies clamped 3D transform on pointerMove and resets on pointerLeave', () => {
    const onClick = vi.fn();
    const { container } = render(
      <TiltCard maxTilt={5}>
        <button type="button" onClick={onClick}>
          Inspect Card
        </button>
      </TiltCard>
    );

    const wrapper = container.firstChild;
    vi.spyOn(wrapper, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 200,
      height: 200,
      right: 200,
      bottom: 200,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    fireEvent.pointerMove(wrapper, { clientX: 200, clientY: 0, pointerType: 'mouse' });
    expect(wrapper.style.transform).toBe('perspective(900px) rotateX(5deg) rotateY(5deg)');

    fireEvent.pointerLeave(wrapper);
    expect(wrapper.style.transform).toBe('');

    fireEvent.click(screen.getByRole('button', { name: /Inspect Card/i }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('stays static on touch pointers and when prefers-reduced-motion is enabled', () => {
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    const { container } = render(
      <TiltCard>
        <div>Content</div>
      </TiltCard>
    );

    const wrapper = container.firstChild;
    vi.spyOn(wrapper, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 200,
      height: 200,
      right: 200,
      bottom: 200,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    fireEvent.pointerMove(wrapper, { clientX: 180, clientY: 20, pointerType: 'mouse' });
    expect(wrapper.style.transform).toBe('');

    fireEvent.pointerMove(wrapper, { clientX: 180, clientY: 20, pointerType: 'touch' });
    expect(wrapper.style.transform).toBe('');
  });
});
