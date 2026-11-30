import { Composition, Folder } from 'remotion';
import { Launch16x9, Launch9x16 } from './Launch';

export const RemotionRoot: React.FC = () => (
  <Folder name="Launch-film">
    <Composition id="Launch16x9" component={Launch16x9} durationInFrames={1200} fps={30} width={1920} height={1080} />
    <Composition id="Launch9x16" component={Launch9x16} durationInFrames={600} fps={30} width={1080} height={1920} />
  </Folder>
);
