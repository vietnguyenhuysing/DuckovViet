import { useEffect, useState } from 'react';
import { ConceptDirectionId } from './art/artData';
import { ArtBibleView, ArtSection } from './components/ArtBibleView';
import { SealGameplayTestbed } from './components/SealGameplayTestbed';

const DIR_STORAGE_KEY = 'sealov_selected_art_dir_v1';

export default function App() {
  const [viewMode, setViewMode] = useState<'art' | 'testbed'>('art');
  const [artSection, setArtSection] = useState<ArtSection>('overview');
  const [selectedDirection, setSelectedDirection] = useState<ConceptDirectionId>(() => {
    try {
      const saved = localStorage.getItem(DIR_STORAGE_KEY);
      if (saved === 'a' || saved === 'b' || saved === 'c') return saved;
    } catch {
      // ignore
    }
    return 'a';
  });

  useEffect(() => {
    try {
      localStorage.setItem(DIR_STORAGE_KEY, selectedDirection);
    } catch {
      // ignore
    }
  }, [selectedDirection]);

  if (viewMode === 'testbed') {
    return <SealGameplayTestbed onBackToArtBible={() => setViewMode('art')} />;
  }

  return (
    <ArtBibleView
      activeSection={artSection}
      selectedDirection={selectedDirection}
      onChangeSection={setArtSection}
      onSelectDirection={setSelectedDirection}
      onOpenTestbed={() => setViewMode('testbed')}
    />
  );
}
