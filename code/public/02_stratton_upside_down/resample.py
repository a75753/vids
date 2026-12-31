#!/usr/bin/env python3
import wave
import numpy as np
from scipy.signal import resample

# Read original
with wave.open('public/02_stratton_upside_down/voice.wav', 'rb') as w:
    n_channels = w.getnchannels()
    sampwidth = w.getsampwidth()
    framerate = w.getframerate()
    n_frames = w.getnframes()
    audio_data = w.readframes(n_frames)

# Convert to numpy array
if sampwidth == 2:
    dtype = np.int16
elif sampwidth == 4:
    dtype = np.int32
else:
    raise ValueError(f"Unsupported sample width: {sampwidth}")

audio = np.frombuffer(audio_data, dtype=dtype)
if n_channels > 1:
    audio = audio.reshape(-1, n_channels)

print(f"Original: {n_frames} frames, {framerate} Hz, {n_channels} ch, {sampwidth*8} bit")

# Resample to 44100 Hz
target_rate = 44100
ratio = target_rate / framerate
new_length = int(len(audio) * ratio)
audio_resampled = resample(audio, new_length)

# Convert back to int16
audio_resampled = np.clip(audio_resampled, -32768, 32767).astype(np.int16)

# Write new WAV
with wave.open('public/02_stratton_upside_down/voice.wav', 'wb') as w:
    w.setnchannels(n_channels)
    w.setsampwidth(2)  # 16-bit
    w.setframerate(target_rate)
    w.writeframes(audio_resampled.tobytes())

print(f"Resampled: {new_length} frames, {target_rate} Hz")
print(f"Duration: {new_length / target_rate:.2f} seconds")