import { describe, expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  AudioVisualizer,
  getAcousticZoneForHz,
  getAudioBandEnergy,
} from '../src/components/library/audio-visualizer';

describe('Audio visualizer signal boundaries', () => {
  test('silence stays silent rather than generating an idle signal', () => {
    expect(getAudioBandEnergy(new Uint8Array(4096), 48000, 20, 20000)).toBe(0);
  });
  test('partial FFT bins are weighted without including adjacent bands', () => {
    const data = new Uint8Array([0, 255, 0, 0]);
    expect(getAudioBandEnergy(data, 800, 150, 250)).toBeCloseTo(0.5);
    expect(getAudioBandEnergy(data, 800, 100, 200)).toBe(1);
    expect(getAudioBandEnergy(data, 800, 200, 300)).toBe(0);
  });
  test('bands above Nyquist and invalid inputs return zero', () => {
    const data = new Uint8Array([255, 255]);
    expect(getAudioBandEnergy(data, 800, 400, 20000)).toBe(0);
    expect(getAudioBandEnergy(data, 0, 20, 60)).toBe(0);
    expect(getAudioBandEnergy(data, 800, NaN, 60)).toBe(0);
    expect(getAudioBandEnergy(data, 800, 100, 50)).toBe(0);
    expect(getAudioBandEnergy(new Uint8Array(), 48000, 20, 60)).toBe(0);
  });
  test('frequency grouping handles zone boundaries', () => {
    expect(getAcousticZoneForHz(60).id).toBe('subBass');
    expect(getAcousticZoneForHz(61).id).toBe('bass');
    expect(getAcousticZoneForHz(30000).id).toBe('brilliance');
  });
});

describe('Audio visualizer server composition', () => {
  const variants = ['radial', 'halo', 'bars', 'wave', 'silk', 'orb', 'led', 'scope'];
  for (const variant of variants) {
    test(`${variant} renders without browser APIs and preserves caller content`, () => {
      const html = renderToStaticMarkup(
        <AudioVisualizer variant={variant} aria-label="Spectrum" className="h-40">
          <button type="button">Play</button>
        </AudioVisualizer>,
      );
      expect(html).toContain('data-slot="audio-visualizer"');
      expect(html).toContain('aria-hidden="true"');
      expect(html).toContain('aria-label="Spectrum"');
      expect(html).toContain('h-40');
      expect(html).toContain('>Play</button>');
      expect(html).not.toContain('data-ready="true"');
    });
  }
});
