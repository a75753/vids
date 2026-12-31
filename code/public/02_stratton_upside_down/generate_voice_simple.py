#!/usr/bin/env python3
import asyncio
import edge_tts

# Simple text with prosody control - no special style that might cause issues
TEXT = """What if you woke up tomorrow... and the entire world was upside down?

The sky below you. The ground above you. Even your own hands... moving in the wrong direction.

Sounds impossible... right?

Well, in eighteen ninety-six... a scientist named George Stratton... decided to try it.

He built a special pair of optical lenses... that flipped everything upside down.

Then he wore them... and tried to live normally.

At first... walking was confusing. Reaching for objects... became a nightmare. Even his own body... seemed to be in the wrong place.

But something incredible... started happening.

His brain... began adapting.

After days of practice... he became much better... at moving around in this upside-down world.

His experiment showed... that the brain can adapt to unusual visual information... by learning new connections between sight... movement... and touch.

He didn't change the world.

He changed... how his brain understood it."""

async def main():
    print("Generating voiceover with edge-tts (ChristopherNeural, simple prosody)...")
    # Use prosody rate=-5% for slightly slower, more documentary feel
    communicate = edge_tts.Communicate(TEXT, "en-US-ChristopherNeural", rate="-5%", pitch="+0Hz")
    await communicate.save("public/02_stratton_upside_down/voice.mp3")
    print("Voice saved to voice.mp3")

if __name__ == "__main__":
    asyncio.run(main())