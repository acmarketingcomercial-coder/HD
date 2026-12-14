import React from 'react';
import {Composition} from 'remotion';
import '@fontsource/barlow-condensed/800-italic.css';
import '@fontsource/inter/600.css';
import {StoryPilot} from './compositions/StoryPilot';
import {IsabelaBumper08} from './compositions/IsabelaBumper08';
import {NEXT_CLIENT_COLOR_PLACEHOLDER} from './isabela-bumper-08/theme';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="StoryPilot"
      component={StoryPilot}
      durationInFrames={150}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="IsabelaBumper08"
      component={IsabelaBumper08}
      durationInFrames={240}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{nextClientColor: NEXT_CLIENT_COLOR_PLACEHOLDER}}
    />
  </>
);
