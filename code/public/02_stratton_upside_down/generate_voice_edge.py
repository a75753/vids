#!/usr/bin/env python3
import asyncio
import edge_tts

# High-quality SSML with documentary style, natural pauses, and proper prosody
SSML = '''<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="http://www.w3.org/2001/mstts" xml:lang="en-US">
  <voice name="en-US-ChristopherNeural">
    <mstts:express-as style="documentary-narration" styledegree="1.3">
      <prosody rate="-3%" pitch="+0%" volume="medium">
        What if you woke up tomorrow... and the entire world was upside down?
        <break time="700ms"/>
        The sky below you. The ground above you. Even your own hands... moving in the wrong direction.
        <break time="600ms"/>
        Sounds impossible... right?
        <break time="900ms"/>
        Well, in eighteen ninety-six... a scientist named George Stratton... decided to try it.
        <break time="700ms"/>
        He built a special pair of optical lenses... that flipped everything upside down.
        <break time="600ms"/>
        Then he wore them... and tried to live normally.
        <break time="700ms"/>
        At first... walking was confusing. Reaching for objects... became a nightmare. Even his own body... seemed to be in the wrong place.
        <break time="900ms"/>
        But something incredible... started happening.
        <break time="500ms"/>
        His brain... began adapting.
        <break time="500ms"/>
        After days of practice... he became much better... at moving around in this upside-down world.
        <break time="800ms"/>
        His experiment showed... that the brain can adapt to unusual visual information... by learning new connections between sight... movement... and touch.
        <break time="700ms"/>
        He didn't change the world.
        <break time="500ms"/>
        He changed... how his brain understood it.
      </prosody>
    </mstts:express-as>
  </voice>
</speak>'''

async def main():
    print("Generating voiceover with edge-tts (ChristopherNeural, documentary-narration)...")
    communicate = edge_tts.Communicate(SSML, "en-US-ChristopherNeural")
    await communicate.save("public/02_stratton_upside_down/voice.wav")
    print("Voice saved to public/02_stratton_upside_down/voice.wav")

if __name__ == "__main__":
    asyncio.run(main())