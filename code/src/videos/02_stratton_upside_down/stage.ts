// 02_stratton_upside_down staging: character positions per shot
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
};

// Valid expressions: neutral, happy, fake, sad, smirk, worried, surprised, closed, wink, angry, smug, tired, proud, rage, grin, shock

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  const extra: string[] = [];

  const baseHour = 7;
  const hour = baseHour + f / 30 / 120;

  switch (s.name) {
    case 'bedroom': {
      // Scene 1: Normal bedroom -> wake up -> camera to window -> WORLD FLIPS 180
      P.push({
        who: 'magee',
        p: [-0.3, 0.5, 3.2],
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [90, 'lookSide', 'surprised'],    // valid
          [150, 'think', 'surprised'],      // valid
          [180, 'lookSide', 'worried'],     // valid
        ]),
        gaze: 'cam',
        scale: 1.0,
      });
      extra.push('bedroom');
      break;
    }

    case 'intro': {
      // Scene 2: First upside-down struggle (7-12s), then portrait + 1896 (12-17s)
      if (lf < 150) {
        P.push({
          who: 'magee',
          p: [0, 0, 4],
          ...seq(lf, [
            [0, 'walk', 'worried'],         // valid
            [60, 'slump', 'tired'],         // valid
            [120, 'cross', 'annoyed'],      // 'annoyed' -> use 'smirk' or 'angry'
          ]),
          gaze: [0, 1, 3],
          scale: 1.0,
        });
        extra.push('upside_down_room');
      } else {
        P.push({
          who: 'magee',
          p: [0, 0, 6],
          ...seq(lf - 150, [
            [0, 'idle', 'neutral'],
            [30, 'proud', 'confident'],     // 'confident' -> use 'proud'
            [90, 'present', 'smug'],        // valid
          ]),
          gaze: 'cam',
          scale: 1.0,
        });
        extra.push('portrait');
      }
      break;
    }

    case 'glasses': {
      P.push({
        who: 'magee',
        p: [0, 0, 5.5],
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [10, 'think', 'surprised'],
          [30, 'present', 'neutral'],
          [50, 'think', 'surprised'],       // valid
          [80, 'lookSide', 'worried'],      // valid
        ]),
        gaze: 'cam',
        scale: 1.0,
      });
      extra.push('glasses_closeup');
      break;
    }

    case 'struggle': {
      P.push({
        who: 'magee',
        p: [-0.5, 0, 4],
        ...seq(lf, [
          [0, 'walk', 'worried'],
          [30, 'idle', 'worried'],
          [45, 'point', 'surprised'],       // 'frustrated' -> surprised
          [60, 'slump', 'tired'],
          [90, 'cross', 'smirk'],           // 'annoyed' -> smirk
          [120, 'tiredWalk', 'worried'],
        ]),
        gaze: [0.5, 1, 3.5],
        scale: 1.0,
      });
      extra.push('room_props');
      break;
    }

    case 'adapts': {
      P.push({
        who: 'magee',
        p: [0, 0, 4],
        ...seq(lf, [
          [0, 'walk', 'proud'],             // 'determined' -> proud
          [40, 'idle', 'neutral'],          // 'focused' -> neutral
          [60, 'present', 'proud'],         // valid
          [90, 'walk', 'happy'],            // valid
          [130, 'cheer', 'grin'],           // valid
        ]),
        gaze: [0, 1, 3.5],
        scale: 1.0,
      });
      extra.push('calendar_flip');
      break;
    }

    case 'insight': {
      P.push({
        who: 'magee',
        p: [0, 0, 5],
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [30, 'think', 'neutral'],         // 'wise' -> think + neutral
          [60, 'wink', 'smug'],             // valid
          [90, 'present', 'proud'],         // 'confident' -> proud
        ]),
        gaze: 'cam',
        scale: 1.0,
      });
      extra.push('final');
      break;
    }
  }

  autoGaze(P, Mt);

  return {
    people: P,
    carts: [],
    extra,
    cars: K,
    meters: Mt,
    things: {},
    clock: hour,
    nStoryCars: K.length,
  };
}