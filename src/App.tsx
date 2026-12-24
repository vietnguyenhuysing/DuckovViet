import { useState } from 'react';
import { ArtBibleView, ArtSection } from './components/ArtBibleView';

export default function App() {
  const [artSection, setArtSection] = useState<ArtSection>('turnarounds');

  return (
    <ArtBibleView
      activeSection={artSection}
      onChangeSection={setArtSection}
    />
  );
}
