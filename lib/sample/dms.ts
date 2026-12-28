const img = (id: string) => `https://images.unsplash.com/photo-${id}?w=120&auto=format&fit=crop&q=80`;
export const sampleThreads = [
  { id: 'dm-melo', name: 'Melo', handle: '@defnotmel', avatar: img('1517841905240-472988babdf9'), messages: [
    { sender: 'Melo', text: 'sent you White Ferrari on a postcard earlier!', time: '4:43 PM' },
    { sender: 'Lyna', text: 'omg i just saw it on my feed it fits the vibe so well', time: '4:45 PM' },
  ] },
  { id: 'dm-maya', name: 'maya', handle: '@mayarchives', avatar: img('1539571696357-5a69c17a67c6'), messages: [
    { sender: 'maya', text: 'did you pop out the 2nd vinyl on my 5-track shelf yet?', time: '2:15 PM' },
  ] },
];
