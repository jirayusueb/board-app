'use client';

import { Tldraw } from 'tldraw';
import 'tldraw/tldraw.css';
import { useSyncDemo } from '@tldraw/sync';

export function BoardDetailContainer({ code }: { code: string }) {
  const store = useSyncDemo({ roomId: code });

  return (
    <div className="fixed inset-0 h-screen w-screen">
      <Tldraw store={store} />
    </div>
  );
}
