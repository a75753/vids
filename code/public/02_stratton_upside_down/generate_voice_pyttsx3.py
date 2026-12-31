#!/usr/bin/env python3
import pyttsx3

TEXT = """What if you woke up tomorrow and the entire world was upside down?

The sky below you. The ground above you. Even your own hands moving in the wrong direction.

Sounds impossible, right?

Well, in eighteen ninety-six, a scientist named George Stratton decided to try it.

He built a special pair of optical lenses that flipped everything upside down.

Then, he wore them and tried to live normally.

At first, walking was confusing. Reaching for objects became a nightmare. Even his own body seemed to be in the wrong place.

But something incredible started happening.

His brain began adapting.

After days of practice, he became much better at moving around in this upside-down world.

His experiment showed that the brain can adapt to unusual visual information by learning new connections between sight, movement, and touch.

He didn't change the world.

He changed how his brain understood it."""

def main():
    engine = pyttsx3.init()
    
    # Get available voices
    voices = engine.getProperty('voices')
    print("Available voices:")
    for i, voice in enumerate(voices):
        print(f"  {i}: {voice.name} - {voice.id}")
    
    # Try to find a good male US English voice
    selected_voice = None
    for voice in voices:
        if 'english' in voice.name.lower() and ('male' in voice.name.lower() or 'david' in voice.name.lower() or 'mark' in voice.name.lower() or 'zira' not in voice.name.lower()):
            selected_voice = voice.id
            break
    
    if selected_voice:
        engine.setProperty('voice', selected_voice)
        print(f"Selected voice: {selected_voice}")
    else:
        # Use first available
        engine.setProperty('voice', voices[0].id)
        print(f"Using default voice: {voices[0].id}")
    
    # Set rate (words per minute) - slower for documentary style
    engine.setProperty('rate', 165)  # Default is ~200
    
    # Set volume
    engine.setProperty('volume', 1.0)
    
    # Save to file
    output_path = "public/02_stratton_upside_down/voice.wav"
    engine.save_to_file(TEXT, output_path)
    engine.runAndWait()
    print(f"Voice saved to {output_path}")

if __name__ == "__main__":
    main()