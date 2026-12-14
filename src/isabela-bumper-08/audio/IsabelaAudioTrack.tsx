import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import cues from '../audio-cues.json';

// Música e SFX 100% síntese procedural original (numpy/scipy), gerados por
// scripts/synth-isabela-audio.py — sem consumo de APIs pagas (ElevenLabs etc.).
// AUDIO_READY vira true após a síntese local confirmar os arquivos em
// public/isabela-bumper-08/audio/. Enquanto false, o preview roda mudo e
// a lacuna é reportada, nunca simulada.
export const AUDIO_READY = true;

const AUDIO_BASE = 'isabela-bumper-08/audio';

export const IsabelaAudioTrack: React.FC = () => {
  if (!AUDIO_READY) return null;
  return (
    <>
      <Audio src={staticFile(`${AUDIO_BASE}/music_bed.wav`)} />
      {cues.sfx.map((cue) => (
        <Sequence key={cue.id} from={cue.startFrame} durationInFrames={cue.durationFrames} layout="none">
          <Audio src={staticFile(`${AUDIO_BASE}/sfx_${cue.id}.wav`)} />
        </Sequence>
      ))}
    </>
  );
};
