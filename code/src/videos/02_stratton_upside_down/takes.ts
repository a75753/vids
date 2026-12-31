// 02_stratton_upside_down camera: continuous takes per shot, measured framing
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  // Scene 1: Bedroom - normal -> camera to window -> WORLD FLIPS 180
  {
    name: 'bedroom',
    why: 'wakes up in bed, slow push to window, then SUDDEN world rotates 180',
    keys: [
      K(R.bedroom, 'magee', 'MS', 20, 5, 44, {push: 1.02}), // medium shot in bed
      K(T('bedroom', 'woke'), 'magee', 'MCU', 10, 3, 40, {move: 'arc', lead: 0.4, dur: 1.2, push: 1.05}), // push in on face
      K(R.bedroom + 3.0, 'magee', 'MCU', -5, 2, 40, {move: 'dolly', lead: 0.3, dur: 2.0, push: 1.03}), // camera dolly toward window
      K(R.bedroom + 5.0, 'magee', 'CU', 0, 0, 38, {push: 1.08, roll: Math.PI}), // SUDDEN 180 flip at 5s
    ],
  },

  // Scene 2: First upside-down struggle (7-12s), then portrait + 1896 (12-17s)
  {
    name: 'intro',
    why: 'first: character struggling in upside-down space, then: portrait of Stratton, year 1896 appears',
    keys: [
      // Part A: Upside-down struggle (first 5s of this shot)
      K(R.intro, 'magee', 'FS', 0, 10, 48, {push: 1.0, roll: Math.PI}), // wide, upside down
      K(R.intro + 1.0, 'magee', 'MS', 10, 5, 44, {move: 'arc', lead: 0.3, dur: 1.5, roll: Math.PI}), // stumbling
      K(R.intro + 3.0, 'magee', 'CU', -15, 3, 38, {push: 1.1, roll: Math.PI}), // frustrated face
      // Part B: Transition to portrait (at ~5s into shot = 12s total)
      K(R.intro + 5.0, 'magee', 'MS', 15, 8, 44, {push: 1.02, roll: 0}), // world rights, portrait framing
      K(R.intro + 7.0, 'magee', 'MCU', 5, 4, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.05}), // push to face
      K(R.intro + 10.0, 'glasses:magee', 'ECU', 0, 0, 35, {push: 1.1}), // extreme close-up on glasses
    ],
  },

  // Scene 3: Glasses close-up - puts them on, POV flip
  {
    name: 'glasses',
    why: 'close on lenses, puts on, POV flip',
    keys: [
      K(R.glasses, 'glasses:magee', 'ECU', 0, 0, 32, {push: 1.15}), // extreme close-up on lenses
      K(T('glasses', 'wore') + 0.3, 'magee', 'CU', -10, 2, 38, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.1}), // pulls back as he puts on
      K(T('glasses', 'normally') - 0.5, 'magee', 'CU', 15, -2, 38, {push: 1.12, roll: Math.PI}), // POV flip
    ],
  },

  // Scene 4: Struggle - walking, missing cup, bumping
  {
    name: 'struggle',
    why: 'wide to show body language, MCU on hands missing objects',
    keys: [
      K(R.struggle, 'magee', 'FS', 25, 8, 48), // full body walking
      K(T('struggle', 'Reaching'), 'hands:magee', 'MCU', -20, 3, 40, {push: 1.08}), // hands missing cup
      K(T('struggle', 'nightmare') + 0.3, 'magee', 'MS', 10, 5, 42, {move: 'arc', lead: 0.3, dur: 1.0}), // stumble
      K(T('struggle', 'wrong') + 0.5, 'magee', 'MS', -15, 5, 42, {move: 'arc', lead: 0.3, dur: 1.0}), // bump other side
    ],
  },

  // Scene 5: Adapts - calendar flip, improving
  {
    name: 'adapts',
    why: 'show progression: calendar pages, then confident movement',
    keys: [
      K(R.adapts, 'magee', 'MS', 20, 6, 44), // walking better
      K(T('adapts', 'practice') + 0.5, 'hands:magee', 'MCU', -15, 3, 38, {push: 1.06}), // grabs cup successfully
      K(T('adapts', 'better') + 1.0, 'magee', 'FS', 15, 8, 48, {move: 'arc', lead: 0.4, dur: 1.5}), // confident walk
      K(T('adapts', 'world') - 0.5, 'magee', 'MCU', 0, 4, 40, {push: 1.08}), // happy close-up
    ],
  },

  // Scene 6: Insight - returns to normal, thoughtful, looks at camera
  {
    name: 'insight',
    why: 'pull back to normal world, MCU on thoughtful face, direct address',
    keys: [
      K(R.insight, 'magee', 'MCU', 0, 3, 40, {push: 1.02, roll: -Math.PI}), // world rights itself (counter-roll)
      K(T('insight', 'experiment'), 'magee', 'MCU', -10, 2, 38, {move: 'arc', lead: 0.2, dur: 1.2}), // thoughtful
      K(T('insight', "didn't") + 0.3, 'magee', 'CU', 0, 1, 36, {push: 1.05}), // "didn't change the world"
      K(T('insight', 'changed') + 0.5, 'magee', 'ECU', 0, 0, 34, {push: 1.1}), // "changed how his brain understood it"
      K(T('insight', 'it') + 0.3, 'magee', 'ECU', 0, 0, 32, {push: 1.12}), // final direct look
    ],
  },
];

// No hard cuts needed
export const KICKS: Kick[] = [];

// Whips for the flip moments
export const WHIPS: Whip[] = [
  // Bedroom SUDDEN flip at 5s
  {at: R.bedroom + 5.0, axis: 'z', amt: 0.25, dur: 0.4},
  // Intro: world rights itself at 12s (5s into intro shot)
  {at: R.intro + 5.0, axis: 'z', amt: -0.2, dur: 0.5},
  // Glasses POV flip
  {at: R.glasses + 12.5, axis: 'z', amt: 0.15, dur: 0.5},
  // Insight - world rights itself (counter-rotate)
  {at: R.insight + 0.2, axis: 'z', amt: -0.12, dur: 0.5},
];

export const FLASHES: Flash[] = [];