import React from 'react';
import {Composition} from 'remotion';
import {StoryPilot} from './compositions/StoryPilot';
import {CharSheet} from './jvx/dev/Sheets';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="StoryPilot" component={StoryPilot} durationInFrames={150} fps={30} width={1080} height={1920} />
    <Composition id="JVXCharSheet" component={CharSheet} durationInFrames={1} fps={24} width={1080} height={1920} />
  </>
);
