// 02_stratton_upside_down sound effects: one cue per VISIBLE event, ~30% voice level, starts on exact frame of action
import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';

export const SFX: Sfx[] = [
  // Camera whips/flashes from takes.ts
  ...cameraSfx(),

  // Scene 1: Bedroom - world flip
  cue(R.bedroom + 4.5, 'whoosh', 'world rotates 180 degrees - camera roll', 0.28),

  // Scene 2: Intro - portrait, year appears
  cue(R.intro + 1.0, 'pop_soft', 'year 1896 appears on screen', 0.22),
  cue(R.intro + 2.5, 'click', 'glasses appear in portrait', 0.20),

  // Scene 3: Glasses - puts on glasses, POV flip
  cue(R.glasses + 0.5, 'click', 'picks up glasses', 0.22),
  cue(R.glasses + 1.2, 'pop', 'puts glasses on', 0.25),
  cue(R.glasses + 5.5, 'whoosh_soft', 'POV flip - world upside down for him', 0.25),

  // Scene 4: Struggle - walking, missing cup, bumping
  cue(R.struggle + 0.8, 'thud', 'stumbles first step', 0.22),
  cue(R.struggle + 3.5, 'buzz_wrong', 'reaches for cup, misses', 0.25),
  cue(R.struggle + 5.0, 'impact', 'bumps into bookshelf', 0.28),
  cue(R.struggle + 7.0, 'thud', 'stumbles again', 0.22),

  // Scene 5: Adapts - calendar flip, improving
  cue(R.adapts + 0.5, 'paper', 'calendar pages flip (days passing)', 0.20),
  cue(R.adapts + 3.0, 'pop_soft', 'successfully grabs cup', 0.22),
  cue(R.adapts + 5.5, 'chime_up', 'walks confidently - success moment', 0.25),

  // Scene 6: Insight - world rights itself, thoughtful face
  cue(R.insight + 0.2, 'whoosh_soft', 'world rights itself (counter-rotate)', 0.25),
  cue(R.insight + 2.0, 'ding', '"didn\'t change the world" - realization', 0.22),
  cue(R.insight + 4.5, 'chime_down', '"changed how his brain understood it" - final insight', 0.24),
];