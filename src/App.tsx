import { useState } from 'react';
import { ArtBibleView, ArtSection } from './components/ArtBibleView';

export default function App() {
  const [artSection, setArtSection] = useState<ArtSection>('weapons');

  return (
    <ArtBibleView
      activeSection={artSection}
      onChangeSection={setArtSection}
    />
  );
}
