import { UniverseData } from '../types/universe';

export const DEFAULT_UNIVERSE_DATA: UniverseData = {
  coupleNames: {
    boy: 'Kai',
    girl: 'Moon',
    flower: 'White Lily',
    siteTitle: 'Moon – A Little World Made With Love',
    subtitle: 'For the girl who turned my quietest nights into poetry.',
  },
  timeline: [
    {
      id: 't1',
      date: 'October 14',
      title: 'The First Time Our Worlds Touched',
      location: 'Under a quiet autumn sky',
      description:
        'I still remember the exact softness in your voice when you first laughed. It felt less like meeting someone new and more like finally coming home after wandering for years in the dark.',
      quote: '“Some souls carry moonlight inside them; you didn’t even have to try to light up my whole world.”',
      tag: 'The Beginning',
    },
    {
      id: 't2',
      date: 'November 08',
      title: 'Late Night Talks & Falling Stars',
      location: 'Between midnight and 3 AM',
      description:
        'We spoke until the clock lost meaning. You told me your favorite flower was the white lily—how pure, graceful, and resilient it feels even in quiet rooms. That night, I silently promised myself I would always bring that peace into your life.',
      quote: '“I learned to love the silence, because with you, even silence sounded like home.”',
      tag: 'First Spark',
    },
    {
      id: 't3',
      date: 'December 21',
      title: 'A Bouquet of White Lilies in the Rain',
      location: 'The corner streetlamp',
      description:
        'The sky opened up just as we met, droplets clinging to the white petals I held behind my back. Seeing your eyes brighten when you saw them is a photograph I carry inside my chest every single day.',
      quote: '“You smiled like the rain had only fallen so the lilies could glisten for you.”',
      tag: 'Unforgettable',
    },
    {
      id: 't4',
      date: 'February 19',
      title: 'Our Quiet Stargazing Promise',
      location: 'On the hill above the city lights',
      description:
        'Wrapped in one blanket with two mugs of warm tea going cold beside us, we mapped out our future across the stars—the little sunlit home, the countries we would wander, and the vows we would never break.',
      quote: '“Out of every constellation in the sky, my favorite will always be the freckles of light in your eyes.”',
      tag: 'Promise',
    },
    {
      id: 't5',
      date: 'Every Storm We Survived',
      title: 'Choosing You, Even on Hard Days',
      location: 'In every honest conversation',
      description:
        'We were never perfect, Moon. There were moments where my words fell short or silence stretched too far. Yet every time, we chose patience over pride. Loving you taught me how to apologize softly and hold on more gently.',
      quote: '“Real love is not never stumbling; it is kneeling beside each other and rebuilding with kinder hands.”',
      tag: 'Growth',
    },
    {
      id: 't6',
      date: 'Always & Beyond',
      title: 'This Little Universe For You',
      location: 'Right here, forever',
      description:
        'I built this quiet place beneath the stars so that whenever the world feels too heavy or too loud, you can step inside and remember how deeply, fiercely, and unconditionally you are loved by Kai.',
      quote: '“If I had a single flower for every time I thought of you, I could walk forever through a garden of white lilies.”',
      tag: 'Forever',
    },
  ],
  letter: {
    salutation: 'My Dearest Moon,',
    dateLine: 'Written beneath a quiet midnight sky',
    paragraphs: [
      'I sat down tonight to write something ordinary, a simple note to remind you that I love you. Instead, the words kept spilling over until they felt like this entire sky—because loving you has never been ordinary to me. You are the softness at the edge of my toughest days, the quiet grace in a noisy world, and the warmth I never knew I was waiting for until you walked into my life.',
      'Before anything else, I want to speak honestly from the deepest corner of my heart. I am sorry for every single moment I failed to love you as gently as you deserved. I regret the times my words were careless, the hours where stubborn silence lasted longer than it should have, and every tear I ever caused to fall from your eyes. Watching you hurt because of me is the heaviest regret I carry. You deserve a love that never makes you doubt your worth, never leaves you waiting in the cold, and always listens to the quiet things your heart is trying to say.',
      'Thank you for staying. Thank you for forgiving my imperfect edges while teaching me how to become a steadier, kinder man. Every white lily I see reminds me of you—pure, calm, breathtaking without ever needing to shout for attention. Whenever you hold one, I hope you remember that my heart belongs to you with that exact same honesty.',
      'Here are the promises I want to keep for the rest of my life: I promise to protect your peace as fiercely as I guard my own breath. I promise to listen not just to win an argument, but to understand the universe inside your soul. I promise to celebrate your smallest victories, wipe away your heaviest tears, and keep bringing you white lilies on ordinary Tuesdays just to watch you smile.',
      'One day, when our hair turns silver and our hands hold decades of memories, I want to look across a quiet porch at twilight and still thank the stars that my path crossed yours. No matter how many seasons pass or how far we wander, you will always be my home, my safe harbor, and my Moon.',
    ],
    closing: 'Forever yours, under every sky and every lifetime,',
    signature: 'Kai',
    ps: 'P.S. Whenever you doubt how deeply you are loved, open this letter and breathe. Every word here is a promise I intend to spend my entire life proving to you.',
  },
  notes: [
    {
      id: 'n1',
      category: 'Shayari',
      title: 'Chaand Aur Safed Phool',
      text: '“Chaand ki roshni bhi feeki pad jaaye teri muskaan ke aage,\nSafed lily si paak hai tu, har khwahish adhoori hai tere bina…”',
      translation: '“Even the moonlight fades beside the gentle grace of your smile; you are as pure as a white lily, and every wish of mine feels incomplete without you.”',
      date: 'For sleepless nights',
    },
    {
      id: 'n2',
      category: 'Love Note',
      title: 'On Ordinary Tuesdays',
      text: 'I don’t just love you on anniversaries or candlelit evenings. I love you when your hair is tied up messily, when you get sleepy mid-sentence, and when you laugh at your own jokes before you finish telling them.',
      date: 'From Kai’s heart',
    },
    {
      id: 'n3',
      category: 'Shayari',
      title: 'Mera Sukoon',
      text: '“Thak kar jab duniya ke shor se laut aata hoon main,\nTere ek lafz se saare gham khud-ba-khud so jaate hain.”',
      translation: '“When I return exhausted from the noise of the entire world, a single word from you puts every worry gently to sleep.”',
      date: 'Midnight reflection',
    },
    {
      id: 'n4',
      category: 'Promise',
      title: 'When You Feel Small',
      text: 'Whenever life convinces you that you are too much or not enough, come sit with me. I will spend an entire evening naming every miracle I see inside you until you start seeing yourself through my eyes.',
      date: 'Always true',
    },
    {
      id: 'n5',
      category: 'Midnight Thought',
      title: 'Why I Call You Moon',
      text: 'Even when you go through quiet phases and hide behind clouds, you never stop being whole. You never stop glowing. And you never stop pulling my heart back toward you like the tide.',
      date: '2:14 AM',
    },
    {
      id: 'n6',
      category: 'Shayari',
      title: 'Hamesha Ke Liye',
      text: '“Waqt badal jaaye, mausam dhal jaaye, chahe sitaare gir jaayein,\nMera haath tere haath se kabhi juda na hoga, yeh mera vaada hai Moon.”',
      translation: '“Though time shifts, seasons fade, and even the stars fall from heaven—my hand will never leave yours. That is my solemn promise, Moon.”',
      date: 'Forever vow',
    },
  ],
  memories: [
    {
      id: 'm1',
      type: 'photo',
      url: './images/white-lily-bouquet.jpg',
      title: 'Your Favorite White Lilies',
      date: 'Every time I think of you',
      caption: 'Fresh Casablanca lilies glistening under soft moonlight—nothing in nature reminds me more of your grace, softness, and quiet strength.',
      location: 'Our Garden of Thoughts',
    },
    {
      id: 'm2',
      type: 'photo',
      url: './images/memory-rain.jpg',
      title: 'Walking Beneath One Umbrella',
      date: 'December Rain',
      caption: 'My shoulder was completely soaked because I kept tilting the umbrella over you, and honestly I would gladly walk through a hundred storms just to keep you dry.',
      location: 'Old Cobblestone Street',
    },
    {
      id: 'm3',
      type: 'photo',
      url: './images/memory-stargaze.jpg',
      title: 'Two Cups of Tea & A Million Stars',
      date: 'February 19',
      caption: 'The night we forgot our phones inside and talked about every country we want to visit, wrapped in wool and candlelight.',
      location: 'Hilltop Overlook',
    },
    {
      id: 'm4',
      type: 'photo',
      url: './images/memory-coffee.jpg',
      title: 'Quiet Mornings & Sealed Letters',
      date: 'Sunday Morning',
      caption: 'A quiet café corner, warm coffee, a single white lily resting beside a note sealed in gold wax. Simple moments with you feel like luxury.',
      location: 'Window Table #4',
    },
    {
      id: 'm5',
      type: 'photo',
      url: './images/memory-beach.jpg',
      title: 'Silver Waves & Footprints',
      date: 'Midnight Tide',
      caption: 'The ocean reflecting the full moon straight toward us while we walked barefoot along the shore, whispering promises into the breeze.',
      location: 'Moonlit Coastline',
    },
  ],
  dreams: [
    {
      id: 'd1',
      chapter: 'Chapter I',
      title: 'Our Wedding Beneath the Stars',
      subtitle: 'White lilies, warm candlelight, and eternal vows',
      description:
        'I dream of the evening I finally watch you walk toward me beneath arches overflowing with white lilies and soft blush roses. Glass lanterns flickering like trapped stars overhead, tears blurring my vision as I whisper vows I have carried in my heart for years.',
      image: './images/dream-wedding.jpg',
      promises: [
        'White Casablanca lilies down every step of the aisle',
        'Our first slow dance under warm string lights',
        'Vows handwritten on linen paper we frame forever',
      ],
    },
    {
      id: 'd2',
      chapter: 'Chapter II',
      title: 'Our Quiet Sanctuary Home',
      subtitle: 'Warm mornings, tall windows & fresh blooms',
      description:
        'A peaceful house flooded with soft ivory sunlight by day and golden hearth glow by night. Floor-to-ceiling windows looking onto quiet trees, a reading corner for two, coffee simmering in the kitchen, and a glass vase on our table that is never without fresh white lilies.',
      image: './images/dream-home.jpg',
      promises: [
        'Fresh white lilies on the living room table every week',
        'Late-night movies wrapped in the softest ivory blanket',
        'A kitchen filled with laughter, music, and Sunday pancakes',
      ],
    },
    {
      id: 'd3',
      chapter: 'Chapter III',
      title: 'Wandering the World Together',
      subtitle: 'Cliffside dinners & passport pages full of stories',
      description:
        'I want to hold your hand along the cliffside terraces of the Amalfi Coast at dusk, wander through lantern-lit alleys in Kyoto, watch the northern lights dance across quiet snow, and steal kisses on balconies overlooking dark midnight seas.',
      image: './images/dream-travel.jpg',
      promises: [
        'Candlelit dinners overlooking moonlit coastlines',
        'Polaroid albums documenting every city we fall in love with',
        'Getting happily lost in cobblestone villages with no schedule',
      ],
    },
    {
      id: 'd4',
      chapter: 'Chapter IV',
      title: 'Growing Old With You',
      subtitle: 'Silver hair, warm hands & timeless devotion',
      description:
        'This is my favorite dream of all. Decades from now, sitting side by side on a quiet wooden porch overlooking calm water, holding wrinkled hands that still remember every storm we weathered. Still laughing at the same stories, still choosing each other every morning.',
      image: './images/dream-old.jpg',
      promises: [
        'Writing love letters to each other even on our 50th anniversary',
        'Never letting a single day end without saying “I love you”',
        'Loving you softer, deeper, and more faithfully with every grey hair',
      ],
    },
  ],
  voiceMessages: [
    {
      id: 'v1',
      title: 'Open When You Miss Me at Night',
      date: 'Recorded at 12:48 AM',
      duration: '01:24',
      mood: 'Soft & Comforting',
      transcript:
        '“Hey Moon… if you’re listening to this because it’s late and you miss me, close your eyes for a second and place your hand over your heart. Take a deep breath in. I am right there under the exact same moon looking up and thinking about your laugh. You are never alone. Go to sleep peacefully knowing I love you more than yesterday and far less than tomorrow.”',
    },
    {
      id: 'v2',
      title: 'A Quiet Apology & A Promise',
      date: 'From the heart',
      duration: '01:52',
      mood: 'Sincere & Vulnerable',
      transcript:
        '“My love, I wanted you to hear my voice say this clearly: I’m sorry for every moment I ever made you feel unheard or unappreciated. I never want to be the reason your smile dims. I am learning every day how to love you with more patience, gentleness, and honesty. Thank you for holding my hand while I grow into the man you deserve.”',
    },
    {
      id: 'v3',
      title: 'Why You Are My Favorite Person',
      date: 'Sunday Morning',
      duration: '01:08',
      mood: 'Warm & Joyful',
      transcript:
        '“Good morning, beautiful. Just a quick reminder before your day gets busy: the way you care for people, the softness in your voice, and the grace you carry even when you’re tired—it inspires me endlessly. I’m so proud to call you mine. Drink some water, smile once for me, and know I’ll be bringing white lilies soon.”',
    },
  ],
  surprise: {
    hint: 'Enter your favorite flower (one word) or click the glowing lily below to unlock your secret.',
    unlockCode: 'lily',
    title: 'My Eternal Vow To You, Moon',
    message:
      'You found the hidden corner of our universe. Beyond every photo, note, and timeline lies one simple truth I never want you to forget: You are the greatest gift my life has ever received. When you are ready, take my hand—because I didn’t just build this website for today. I built it as a promise for our whole tomorrow.',
    vows: [
      'A lifetime bouquet of white lilies on every milestone and every rainy day.',
      'A real romantic stargazing date planned just for the two of us whenever you say the word.',
      'A handwritten letter delivered in person every year on our anniversary.',
      'Unwavering loyalty, gentleness, and a love that grows quieter, deeper, and stronger with time.',
    ],
    datePromise: 'Redeemable anytime: One Moonlit Evening & White Lilies Date with Kai ♥',
  },
};
