'use client';
import { useState } from 'react';
import FeedHeader from '@/components/feed/FeedHeader';
import LogFeed from '@/components/feed/LogFeed';
import Postcards from '@/components/feed/Postcards';
import Shelves from '@/components/feed/Shelves';
import Stories from '@/components/feed/Stories';
import Vibes from '@/components/feed/Vibes';

export default function Page() {
  const [logging, setLogging] = useState(false);
  return (
    <>
      <FeedHeader onLog={() => setLogging(true)} />
      <Stories />
      <Postcards />
      <Shelves />
      <Vibes />
      <LogFeed adding={logging} setAdding={setLogging} />
    </>
  );
}
