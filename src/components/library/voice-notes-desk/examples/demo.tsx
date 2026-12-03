'use client';

import { VoiceNotesDesk } from '@/components/library/voice-notes-desk';

const sample = {
  title: 'Studio handoff',
  src: '/blocks/voice-notes-desk/studio-handoff.mp3',
  comments: [
    { id: 'first-review', time: 5, text: 'Review the first-run experience with @Inès Moreau.' },
  ],
};

function VoiceNotesDeskDemo() {
  return <VoiceNotesDesk sample={sample} storageKey="docs-demo" className="max-w-4xl" />;
}

export { VoiceNotesDeskDemo };
