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
    window.__deferredPwaPrompt = null;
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

  it('renders mobile & desktop navigation, unlocks all tiers, and flips wall direction in Field Guide', async () => {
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
      await screen.findByRole('heading', {
        name: /Ramesses II \(Ramesses the Great\)/i,
      })
    ).toBeInTheDocument();
    const mirrorBtn = screen.getByRole('button', { name: /Wall LTR/i });
    fireEvent.click(mirrorBtn);
    expect(
      screen.getByRole('button', { name: /Wall RTL/i })
    ).toBeInTheDocument();
  });

  it('walks through the Luxor Statue Decoder direction check and clause decoding', async () => {
    render(<App />);

    const decoderNavButtons = screen.getAllByRole('button', { name: /Decoder/i });
    fireEvent.click(decoderNavButtons[0]!);

    expect(
      await screen.findByText(/Step 1: Spot the Reading Direction/i)
    ).toBeInTheDocument();

    // Default monument (Ramesses II Colossus) is col-rtl -> Read Right -> Left
    fireEvent.click(screen.getByRole('button', { name: /Read Right → Left/i }));
    fireEvent.click(screen.getByRole('button', { name: /Decode Clause 1/i }));

    expect(screen.getByText(/Step 2 · Clause 1/i)).toBeInTheDocument();
  });

  it('prompts to pass Lesson 1 in Drills when no lessons have been passed yet', async () => {
    render(<App />);

    const drillNavButtons = screen.getAllByRole('button', { name: /^Drills$/i });
    fireEvent.click(drillNavButtons[0]!);

    expect(
      await screen.findByRole('heading', {
        name: /Pass Your First Lesson to Start Drilling/i,
      })
    ).toBeInTheDocument();
  });

  it('opens dedicated Unit Overview pages showing every item in Units 1 through 7', async () => {
    render(<App />);

    // Open Unit 6 (Pharaoh Cartouches) even while locked to inspect all cartouches
    fireEvent.click(
      screen.getByRole('button', {
        name: /View Unit 6:/i,
      })
    );

    expect(
      await screen.findByText(/Unit 6 of 7 · 95 Items/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Ramesses II \(Throne Name\)/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Cleopatra VII \(Royal Cartouche/i,
      })
    ).toBeInTheDocument();

    // Switch to Unit 7 from the unit switcher pills
    fireEvent.click(screen.getByRole('button', { name: /Unit 7: Statues/i }));
    expect(
      screen.getByText(/Unit 7 of 7 · 12 Full Monument Inscriptions/i)
    ).toBeInTheDocument();
  });

  it('filters Pharaohs, Gods, and Phrases in the Names tab by tapping the signs they contain', async () => {
    render(<App />);

    const namesTabButtons = screen.getAllByRole('button', { name: /^Names$/i });
    fireEvent.click(namesTabButtons[0]!);

    expect(
      await screen.findByRole('heading', {
        name: /Pharaohs, Gods & Phrases — Find by Signs/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/All \(172\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Kings \(53\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Gods \(58\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Phrases \(61\)/i)).toBeInTheDocument();

    // Tap Crescent Moon (N11) + Three Fox Skins (F31) -> narrows to Ahmose I & Queen Ahmose-Nefertari
    fireEvent.click(
      screen.getByRole('button', { name: /Filter by sign N11/i })
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Filter by sign F31/i })
    );

    expect(screen.getByText(/2 matches/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /^Ahmose I$/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Queen Ahmose-Nefertari/i })
    ).toBeInTheDocument();

    // Clear and filter Phrases by Ankh (S34) + Prosperity fire-drill (U28) -> "Life, Prosperity, Health!"
    fireEvent.click(screen.getByRole('button', { name: /Clear All/i }));
    fireEvent.click(screen.getByRole('button', { name: /Phrases \(61\)/i }));
    fireEvent.click(
      screen.getByRole('button', { name: /Filter by sign S34/i })
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Filter by sign U28/i })
    );

    expect(
      screen.getByRole('heading', { name: /Life, Prosperity, Health!/i })
    ).toBeInTheDocument();

    // Filter All by Sun (N5) + Scarab (L1) + Wedjat Eye (D10) -> Seven Sacred Symbols Talisman Cartouche
    fireEvent.click(screen.getByRole('button', { name: /Clear All/i }));
    fireEvent.click(screen.getByRole('button', { name: /All \(172\)/i }));
    fireEvent.click(
      screen.getByRole('button', { name: /Filter by sign N5/i })
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Filter by sign L1/i })
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Filter by sign D10/i })
    );
    expect(
      screen.getByRole('heading', {
        name: /Seven Sacred Symbols/i,
      })
    ).toBeInTheDocument();
  });

  it('translates a complete Karnak Temple room sentence word-by-word via the Karnak tab', async () => {
    render(<App />);

    const karnakTabButtons = screen.getAllByRole('button', {
      name: /^Karnak$/i,
    });
    fireEvent.click(karnakTabButtons[0]!);

    expect(
      await screen.findByRole('heading', {
        name: /Karnak Temple — Room Sentence Translator/i,
      })
    ).toBeInTheDocument();

    // Open the architectural precinct floorplan map and verify rooms appear
    fireEvent.click(screen.getByRole('button', { name: /Temple Map/i }));
    expect(
      screen.getByText(/Karnak Precinct Architectural Floorplan/i)
    ).toBeInTheDocument();

    // Translate all 6 words of Room 1's Seti II Triple Bark Shrine sentence word-by-word
    const expectedMeanings = [
      'The Good God',
      'Seti II (Userkheperure)',
      'he made (this)',
      'as his monument',
      'for his father Amun-Ra,',
      'Lord of Karnak (Most Select of Places).',
    ];

    expectedMeanings.forEach((meaning, idx) => {
      fireEvent.click(screen.getByRole('button', { name: meaning }));
      if (idx + 1 < expectedMeanings.length) {
        fireEvent.click(screen.getByRole('button', { name: /Next Word/i }));
      } else {
        fireEvent.click(
          screen.getByRole('button', {
            name: /Complete Full Sentence Translation/i,
          })
        );
      }
    });

    expect(screen.getByTestId('gold-star-celebration')).toBeInTheDocument();
    expect(screen.getByText(/Sentence Translated!/i)).toBeInTheDocument();
    expect(
      screen.getByText(/First-Try Accuracy: 6\/6 Words/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/1\/21 Sentences/i)).toBeInTheDocument();
  });

  it('walks room-by-room through Luxor West Bank Temples & Graves via the West Bank tab', async () => {
    render(<App />);

    const westBankTabButtons = screen.getAllByRole('button', {
      name: /^West Bank$/i,
    });
    fireEvent.click(westBankTabButtons[0]!);

    expect(
      await screen.findByRole('heading', {
        name: /West Bank Temples & Graves — Room by Room/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: /Kings Valley \(18\)/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Queens Valley \(8\)/i })
    ).toBeInTheDocument();

    // Open West Bank Map and jump into Tomb KV62 — King Tutankhamun
    fireEvent.click(screen.getByRole('button', { name: /West Bank Map/i }));
    fireEvent.click(
      screen.getAllByRole('button', {
        name: /Tomb KV62 — King Tutankhamun/i,
      })[0]!
    );

    // Step into Room 2 of KV62 (Golden Burial Chamber — North Wall "Opening of the Mouth")
    fireEvent.click(
      screen.getByRole('button', { name: /Room 2 of 3.*Opening of the Mouth/i })
    );

    const kv62Room2Meanings = [
      'The Dual King Kheperkheperure (Pharaoh Ay)',
      'performs the "Opening of the Mouth"',
      'for the Osiris-King Tutankhamun,',
      'True of Voice,',
      'so that he may live forever!',
    ];

    kv62Room2Meanings.forEach((meaning, idx) => {
      fireEvent.click(screen.getByRole('button', { name: meaning }));
      if (idx + 1 < kv62Room2Meanings.length) {
        fireEvent.click(screen.getByRole('button', { name: /Next Word/i }));
      } else {
        fireEvent.click(
          screen.getByRole('button', {
            name: /Complete Full Room Translation/i,
          })
        );
      }
    });

    expect(screen.getByTestId('gold-star-celebration')).toBeInTheDocument();
    expect(screen.getByText(/Room 2 Translated!/i)).toBeInTheDocument();
    expect(
      screen.getByText(/First-Try Accuracy: 5\/5 Words/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/1\/105 Rooms/i)).toBeInTheDocument();

    // Open the Gold Star Index directly from the completion celebration and verify the earned KV62 Gold Star appears!
    fireEvent.click(
      screen.getByRole('button', { name: /View Gold Star Index \(★ 1\)/i })
    );

    expect(
      await screen.findByRole('heading', { name: /1 Gold Star Earned/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', {
        name: /Tomb KV62 — King Tutankhamun.*Opening of the Mouth/i,
      })
    ).toBeInTheDocument();

    // Switch to All Earnable catalog view to inspect all 144 collectible monument, room & unit stars
    fireEvent.click(
      screen.getByRole('button', { name: /All Earnable \(1\/144\)/i })
    );
    expect(
      screen.getByRole('button', { name: /Kings Valley \(1\/54\)/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Queens Valley \(0\/24\)/i })
    ).toBeInTheDocument();
  });

  it('offers to install the app on phones when beforeinstallprompt fires and via Settings guide', async () => {
    const promptSpy = vi.fn().mockResolvedValue(undefined);
    render(<App />);

    // Simulate mobile browser firing beforeinstallprompt
    const installEvent = Object.assign(
      new Event('beforeinstallprompt', { cancelable: true }),
      {
        prompt: promptSpy,
        userChoice: Promise.resolve({
          outcome: 'accepted' as const,
          platform: 'web',
        }),
      }
    );
    fireEvent(window, installEvent);

    const banner = await screen.findByTestId('pwa-install-banner');
    expect(banner).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Install Medew Neter as an App on Your Phone/i,
      })
    ).toBeInTheDocument();

    // Tap "Install App" inside the offer banner -> triggers native browser install prompt
    fireEvent.click(
      screen.getByRole('button', { name: /^Install App$/i })
    );
    expect(promptSpy).toHaveBeenCalledTimes(1);

    // Also verify manual install guide opens from Study Settings when native prompt is consumed
    await vi.waitFor(() => {
      expect(screen.queryByTestId('pwa-install-banner')).not.toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: /Open settings/i }));
    fireEvent.click(screen.getByRole('button', { name: /^Install App$/i }));
    expect(screen.getByTestId('pwa-install-guide-modal')).toBeInTheDocument();
  });
});
