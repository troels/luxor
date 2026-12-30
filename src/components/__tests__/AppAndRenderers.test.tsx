import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../../App';
import { CARD_BY_ID } from '../../data/curriculum';
import { QuadratRenderer } from '../hieroglyphs/QuadratRenderer';

describe('QuadratRenderer, Cartouche Epigraphy & Mobile App Shell', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = '#/';
    window.scrollTo = vi.fn();
  });

  it('mirrors asymmetrical signs in RTL/col-RTL while keeping symmetrical signs unmirrored', () => {
    const ramesses = CARD_BY_ID['cartouche-ramesses2-prenomen']!;

    const { rerender, container } = render(
      <QuadratRenderer node={ramesses.layout} direction="ltr" />
    );

    // In LTR: neither symmetrical Sun (N5) nor asymmetrical Jackal (F12) is mirrored, knot is on right
    expect(
      container.querySelector('[data-sign-id="N5"]')?.getAttribute('data-mirrored')
    ).toBe('false');
    expect(
      container.querySelector('[data-sign-id="F12"]')?.getAttribute('data-mirrored')
    ).toBe('false');
    expect(
      screen.getByTestId('cartouche-frame').getAttribute('data-knot-side')
    ).toBe('right');

    // In RTL: asymmetrical Jackal (F12) mirrors to face right, symmetrical Sun (N5) stays unmirrored, knot moves left
    rerender(<QuadratRenderer node={ramesses.layout} direction="rtl" />);
    expect(
      container.querySelector('[data-sign-id="N5"]')?.getAttribute('data-mirrored')
    ).toBe('false');
    expect(
      container.querySelector('[data-sign-id="F12"]')?.getAttribute('data-mirrored')
    ).toBe('true');
    expect(
      screen.getByTestId('cartouche-frame').getAttribute('data-knot-side')
    ).toBe('left');

    // In Vertical Column RTL: knot sits at bottom, asymmetrical glyphs mirror
    rerender(<QuadratRenderer node={ramesses.layout} direction="col-rtl" />);
    expect(
      screen.getByTestId('cartouche-frame').getAttribute('data-knot-side')
    ).toBe('bottom');
    expect(
      container.querySelector('[data-sign-id="F12"]')?.getAttribute('data-mirrored')
    ).toBe('true');
  });

  it('supports tap-to-inspect callbacks on signs without requiring hover', () => {
    const onSelect = vi.fn();
    const zaRa = CARD_BY_ID['formula-za-ra']!;

    render(<QuadratRenderer node={zaRa.layout} onSelectSign={onSelect} />);
    const duckBtn = screen.getByRole('button', { name: /Inspect sign G39/i });
    fireEvent.click(duckBtn);
    expect(onSelect).toHaveBeenCalledWith('G39');
  });

  it('renders mobile & desktop navigation, unlocks all tiers, and flips wall direction in Field Guide', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /Read the Statues of Luxor/i })
    ).toBeInTheDocument();

    // Unlock all 7 tiers from Dashboard
    const unlockBtn = screen.getByRole('button', { name: /Unlock All Tiers/i });
    fireEvent.click(unlockBtn);
    expect(
      screen.getByRole('button', { name: /All Tiers Unlocked/i })
    ).toBeInTheDocument();

    // Open On-Site Field Guide and flip wall direction to RTL
    const guideNavButtons = screen.getAllByRole('button', { name: /Guide/i });
    fireEvent.click(guideNavButtons[0]!);

    expect(
      screen.getByRole('heading', { name: /Ramesses II \(Ramesses the Great\)/i })
    ).toBeInTheDocument();
    const mirrorBtn = screen.getByRole('button', { name: /Wall LTR/i });
    fireEvent.click(mirrorBtn);
    expect(
      screen.getByRole('button', { name: /Wall RTL/i })
    ).toBeInTheDocument();
  });

  it('walks through the Luxor Statue Decoder direction check and clause decoding', () => {
    render(<App />);

    const decoderNavButtons = screen.getAllByRole('button', { name: /Decoder/i });
    fireEvent.click(decoderNavButtons[0]!);

    expect(
      screen.getByText(/Step 1: Spot the Reading Direction/i)
    ).toBeInTheDocument();

    // Default monument (Ramesses II Colossus) is col-rtl -> Read Right -> Left
    fireEvent.click(screen.getByRole('button', { name: /Read Right → Left/i }));
    fireEvent.click(screen.getByRole('button', { name: /Decode Clause 1/i }));

    expect(screen.getByText(/Step 2 · Clause 1/i)).toBeInTheDocument();
  });

  it('prompts to pass Lesson 1 in Drills when no lessons have been passed yet', () => {
    render(<App />);

    const drillNavButtons = screen.getAllByRole('button', { name: /^Drills$/i });
    fireEvent.click(drillNavButtons[0]!);

    expect(
      screen.getByRole('heading', {
        name: /Pass Your First Lesson to Start Drilling/i,
      })
    ).toBeInTheDocument();
  });

  it('opens dedicated Unit Overview pages showing every item in Units 1 through 7', () => {
    render(<App />);

    // Open Unit 6 (Pharaoh Cartouches) even while locked to inspect all 22 cartouches
    fireEvent.click(
      screen.getByRole('button', {
        name: /View Unit 6: Luxor Pharaoh Cartouches/i,
      })
    );

    expect(
      screen.getByText(/Unit 6 of 7 · 22 Items/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Ramesses II \(Throne Name\)/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Alexander the Great \(Birth Name/i,
      })
    ).toBeInTheDocument();

    // Switch to Unit 7 from the unit switcher pills
    fireEvent.click(screen.getByRole('button', { name: /Unit 7: Statues/i }));
    expect(
      screen.getByText(/Unit 7 of 7 · 8 Full Monument Inscriptions/i)
    ).toBeInTheDocument();
  });
});
