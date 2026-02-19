import { NavItem } from '../../types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/Index', type: 'simple' },
  { 
    label: 'Features', 
    href: '/Features', 
    type: 'mega',
    megaContent: [
      {
        id: '0',
        label: 'Riyadh',
        href: '/Section/949',
        content: [
          { id: 'm1', title: 'Riyadh: A Capital Transformation', category: 'Riyadh', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129102242.jpg' },
          { id: 'm2', title: 'Expo 2030 Riyadh moves into large-scale infrastructure work', category: 'Riyadh', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129165842.jpg' },
          { id: 'm3', title: 'Construction accelerates at Diriyah under $7bn deals', category: 'Riyadh', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129170336.jpg' },
          { id: 'm3b', title: 'Global gateway on way as work on runway takes off', category: 'Riyadh', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129171819.jpg' },
          { id: 'm3c', title: 'New Murabba advances through key partnerships', category: 'Riyadh', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129172615.jpg' },
          { id: 'm3d', title: 'KPC delivers a mega car-park in financial district', category: 'Riyadh', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/02/03/GC_20260203113023.jpg' },
          { id: 'm3e', title: 'Two WOLFF cranes ease work on key mosque', category: 'Riyadh', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129173213.jpg' },
          { id: 'm3f', title: 'Projects at a glance', category: 'Riyadh', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129175629.jpg' },
        ]
      },
      {
        id: '1',
        label: 'ALUPCO Integrated Solutions',
        href: '/Section/1132',
        content: [
          { id: 'm4', title: 'ALUPCO’s integrated leap into end-to-end construction solutions', category: 'ALUPCO Integrated Solutions', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129122718.jpg' }
        ]
      },
      {
        id: '2',
        label: 'Emerging Technologies',
        href: '/Section/1083',
        content: [
           { id: 'm5', title: 'Abu Dhabi’s 16-storey Earth Tower installed in 96 hours', category: 'Emerging Technologies', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129130050.jpg' },
           { id: 'm6', title: 'Smart transparent wood for energy-efficient buildings', category: 'Emerging Technologies', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129152952.jpg' },
           { id: 'm6b', title: '3-D printing breakthrough: A green alternative to concrete', category: 'Emerging Technologies', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129153114.jpg' },
           { id: 'm6c', title: 'How legacy ERP replacement is fuelling the AI surge', category: 'Emerging Technologies', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129153844.jpg' },
           { id: 'm6d', title: 'Airloom’s low-profile wind turbine targets AI data centre surge', category: 'Emerging Technologies', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129154225.jpg' },
        ]
      },
      {
        id: '3',
        label: 'Heavy Equipment Connect',
        href: '/Section/1133',
        content: [
            { id: 'm7', title: 'Machinery sector eyes Vision 2030 growth at key show', category: 'Heavy Equipment Connect', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129181457.jpg' },
            { id: 'm7b', title: 'Saudi Diesel set to underscore equipment leadership at HEC', category: 'Heavy Equipment Connect', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129182404.jpg' },
        ]
      },
      {
        id: '4',
        label: 'Focus: Inclusivity',
        href: '/Section/1134',
        content: [
            { id: 'm8', title: 'Why disability inclusion is a must in the MENA built environment', category: 'Focus: Inclusivity', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129183225.jpg' }
        ]
      },
      {
        id: '5',
        label: 'Roads & Bridges',
        href: '/Section/721',
        content: [
            { id: 'm9', title: 'Riyadh’s $8bn infrastructure overhaul: Paving the way for a global megacity', category: 'Roads & Bridges', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129190328.jpg' },
            { id: 'm9b', title: 'The rise of regenerative infrastructure', category: 'Roads & Bridges', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129191255.jpg' },
            { id: 'm9c', title: 'Unified framework could reshape bridge maintenance', category: 'Roads & Bridges', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129191734.jpg' },
            { id: 'm9d', title: 'Hamm expands portfolio with new compactors, rollers', category: 'Roads & Bridges', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129192049.jpg' },
        ]
      },
      {
        id: '6',
        label: 'MEP Services',
        href: '/Section/879',
        content: [
            { id: 'm10', title: 'How acoustics, AV, and technical design shape high-end real estate', category: 'MEP Services', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129192533.jpg' },
            { id: 'm10b', title: 'Integrating bespoke lighting systems into Hijaz Mountains', category: 'MEP Services', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129193726.jpg' },
            { id: 'm10c', title: 'Blending hi-tech automation with high-end design', category: 'MEP Services', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129194823.jpg' },
            { id: 'm10d', title: 'Egyptian museum relies on advanced climate solutions', category: 'MEP Services', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129195316.jpg' },
            { id: 'm10e', title: 'Siemon unveils unified cabling and connectivity solution', category: 'MEP Services', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129195841.jpg' },
        ]
      },
      {
        id: '7',
        label: 'Ceramics & Sanitary Ware',
        href: '/Section/407',
        content: [
            { id: 'm11', title: 'Geberit’s CleanLine30 sets a new benchmark for minimalist drainage', category: 'Ceramics', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129200056.jpg' },
            { id: 'm11b', title: 'Dubai home facelift taps into Italian craftsmanship', category: 'Ceramics', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129200227.jpg' },
            { id: 'm11c', title: 'Argenta unveils Eterna: Marble reimagined', category: 'Ceramics', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129200358.jpg' },
        ]
      },
      {
        id: '8',
        label: 'Just Out',
        href: '/Section/838',
        content: [
            { id: 'm12', title: 'UD Trucks introduces Kuzer light-duty truck to UAE', category: 'Just Out', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129200911.jpg' },
            { id: 'm12b', title: 'MAGNA elevates large-scale crushing with MT130J debut', category: 'Just Out', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129201204.jpg' },
            { id: 'm12c', title: 'Al Habtoor Motors launches all-electric FUSO eCanter', category: 'Just Out', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129201445.jpg' },
            { id: 'm12d', title: 'SANY, Pony.ai to mass produce autonomous trucks', category: 'Just Out', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129201647.jpg' },
        ]
      },
      {
        id: '9',
        label: 'Legally Bound',
        href: '/Section/763',
        content: [
            { id: 'm13', title: 'Dubai, a rising arbitration hub', category: 'Legally Bound', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129201900.jpg' },
        ]
      },
      {
        id: '10',
        label: 'Regional News',
        href: '/Section/519',
        content: [
            { id: 'm14', title: 'Masterplan ready for Bahrain’s Awali City revamp', category: 'Regional News', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129202340.jpg' },
            { id: 'm14b', title: '$300m Ibri III Solar IPP achieves financial close', category: 'Regional News', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129202659.jpg' },
            { id: 'm14c', title: 'Dar Al Handasah wins Qatar-Bahrain bridge deal', category: 'Regional News', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129202812.jpg' },
            { id: 'm14d', title: 'Acwa buys Engie stake in Kuwait’s Az-Zour project', category: 'Regional News', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129202913.jpg' },
            { id: 'm14e', title: '$119m deals awarded for South Sabah Al Ahmad City', category: 'Regional News', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129203034.jpg' },
            { id: 'm14f', title: 'Design phase begins for Bahrain bridge project', category: 'Regional News', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129203134.jpg' },
            { id: 'm14g', title: 'Digital City Bahrain picks design, lead consultant', category: 'Regional News', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129203242.jpg' },
            { id: 'm14h', title: 'Qatar’s Ras Abu Fontas plant gets Japanese funding', category: 'Regional News', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129203355.jpg' },
        ]
      },
      {
        id: '11',
        label: 'Saudi Focus',
        href: '/Section/954',
        content: [
            { id: 'm15', title: 'Kingdom recalibrates giga-projects: Mukaab and Trojena reassessed', category: 'Saudi Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130102553.jpg' },
            { id: 'm15b', title: 'Tenders issued for Jeddah Metro design consultancy', category: 'Saudi Focus', date: '', imageUrl: 'https://img.tradearabia.com/' },
            { id: 'm15c', title: 'Dar Global, Trump launch $1bn Jeddah project', category: 'Saudi Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130102811.jpg' },
            { id: 'm15d', title: 'SEC seals deal for $1.4bn Rabigh 1 plant expansion', category: 'Saudi Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130102931.jpg' },
            { id: 'm15e', title: 'Riyadh Metro Line 2 extension gets go-ahead', category: 'Saudi Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130103030.jpg' },
            { id: 'm15f', title: 'Work begins on largest government data centre', category: 'Saudi Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130103116.jpg' },
            { id: 'm15g', title: '$1.1bn deals for Masar Destination in Makkah', category: 'Saudi Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130103211.jpg' },
            { id: 'm15h', title: 'ElKhereiji lands KEC residential towers contract', category: 'Saudi Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130103339.jpg' },
            { id: 'm15i', title: 'King Salman Park green corridor work begins', category: 'Saudi Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130104029.jpg' },
            { id: 'm15j', title: 'CATL opens mega energy aftermarket facility', category: 'Saudi Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130104117.jpg' },
            { id: 'm15k', title: 'PIF to build integrated aluminium complex', category: 'Saudi Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130104228.jpg' },
            { id: 'm15l', title: 'Diriyah-Midad tie up for Four Seasons project', category: 'Saudi Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130104315.jpg' },
            { id: 'm15m', title: 'Maaden taps Metso for key gold processing plant', category: 'Saudi Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130104419.jpg' },
            { id: 'm15n', title: 'RMJM unveils ‘Salmani design’ mixed-use project', category: 'Saudi Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130104457.jpg' },
        ]
      },
      {
        id: '12',
        label: 'UAE Focus',
        href: '/Section/625',
        content: [
            { id: 'm16', title: 'Dubai Ruler launches $27.2bn expansion of DIFC', category: 'UAE Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130104802.jpg' },
            { id: 'm16b', title: 'U+A named consultant for Masdar City community', category: 'UAE Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130104935.jpg' },
            { id: 'm16c', title: 'Binghatti unveils world’s first Mercedes-Benz city', category: 'UAE Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130105108.jpg' },
            { id: 'm16d', title: 'Hassyn desal project on track for 2027 completion', category: 'UAE Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130105226.jpg' },
            { id: 'm16e', title: '$10bn lagoon-front city unveiled for Ajman', category: 'UAE Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130105555.jpg' },
            { id: 'm16f', title: 'Shurooq, SEE launch Sharjah Sustainable City II', category: 'UAE Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130105712.jpg' },
            { id: 'm16g', title: 'Bids invited for Al Maktoum airport metro link', category: 'UAE Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130105832.jpg' },
            { id: 'm16h', title: 'Deyaar breaks ground on DWTN Residences', category: 'UAE Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130105925.jpg' },
            { id: 'm16i', title: 'Work commences on Fairmont residences, hotel', category: 'UAE Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130110013.jpg' },
            { id: 'm16j', title: 'Meraas unveils d3 neighbourhood masterplan', category: 'UAE Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130110110.jpg' },
            { id: 'm16k', title: '1.5GW Abu Dhabi solar project secures funding', category: 'UAE Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130110220.jpg' },
            { id: 'm16l', title: 'Dubai launches tender for sewerage tunnels', category: 'UAE Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130110314.jpg' },
            { id: 'm16m', title: 'Arco, Al Futtaim win Expo City Dubai residences deals', category: 'UAE Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130110454.jpg' },
            { id: 'm16n', title: 'ORA signs up consultants for Abu Dhabi’s Bayn', category: 'UAE Focus', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130110731.jpg' },
        ]
      },
      {
        id: '13',
        label: 'Events',
        href: '/Section/672',
        content: [
            { id: 'm17', title: 'Design, data and sustainability take centrestage at Big_5 Construct Saudi', category: 'Events', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130111400.jpg' },
            { id: 'm17b', title: 'Euro Auctions Abu Dhabi sets new hammer record', category: 'Events', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130111452.jpg' },
            { id: 'm17c', title: 'Top construction machinery brands heading to Verona', category: 'Events', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130111558.jpg' },
            { id: 'm17d', title: 'ACI opens registration for 2026 Concrete Convention', category: 'Events', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130111658.jpg' },
            { id: 'm17e', title: 'Diary of events', category: 'Events', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130112025.jpg' },
        ]
      },
      {
        id: '14',
        label: 'Tenders',
        href: '/Section/518',
        content: [
            { id: 'm18', title: 'Tenders', category: 'Tenders', date: '', imageUrl: 'https://img.tradearabia.com//source/GC/2026/02/01/GC_20260201081233.jpg' },
        ]
      },
    ]
  },
  { 
    label: 'GC Essentials', 
    href: '#', 
    type: 'dropdown',
    children: [
      { label: 'Ground Engineering', href: '/SectionEssentials/Ground%20Engineering', type: 'simple' },
      { label: 'Paints and Coatings', href: '/SectionEssentials/Paints%20and%20Coatings', type: 'simple' },
      { label: 'Handtools', href: '/SectionEssentials/Handtools', type: 'simple' },
      { label: 'Instrumentation', href: '/SectionEssentials/Instrumentation', type: 'simple' },
      { label: 'Interiors', href: '/SectionEssentials/Interiors', type: 'simple' },
      { label: 'Lifts and Escalators', href: '/SectionEssentials/Lifts%20and%20Escalators', type: 'simple' },
      { label: 'Lighting', href: '/SectionEssentials/Lighting', type: 'simple' },
      { label: 'Plant & Heavy Machinery', href: '/SectionEssentials/Plant%20and%20Heavy%20Machinery', type: 'simple' },
      { label: '3D Printing', href: '/SectionEssentials/3D%20Printing', type: 'simple' },
      { label: 'BIM', href: '/SectionEssentials/BIM', type: 'simple' },
      { label: 'Bricks and Blocks', href: '/SectionEssentials/Bricks%20and%20Blocks', type: 'simple' },
      { label: 'Demolition', href: '/SectionEssentials/Demolition', type: 'simple' },
      { label: 'Fasteners', href: '/SectionEssentials/Fasteners', type: 'simple' },
      { label: 'AI', href: '/SectionEssentials/AI', type: 'simple' },
      { label: 'Furniture & Fittings', href: '/SectionEssentials/Furniture%20and%20Fittings', type: 'simple' },
      { label: 'Power Tools', href: '/SectionEssentials/Power%20Tools', type: 'simple' },
      { label: 'Prefabricated Buildings', href: '/SectionEssentials/Prefabricated%20Buildings', type: 'simple' },
      { label: 'Training', href: '/SectionEssentials/Training', type: 'simple' },
      { label: 'Roofing', href: '/SectionEssentials/Roofing', type: 'simple' },
      { label: 'Scaffolding', href: '/SectionEssentials/Scaffolding', type: 'simple' },
      { label: 'Sealants', href: '/SectionEssentials/Sealants', type: 'simple' },
      { label: 'Adhesives', href: '/SectionEssentials/Adhesives', type: 'simple' },
      { label: 'Sustainable Buildings', href: '/SectionEssentials/Sustainable%20Buildings', type: 'simple' },
      { label: 'Glass', href: '/SectionEssentials/Glass', type: 'simple' },
    ]
  },
  { label: 'Tech Talks', href: '/SectionEssentials/Tech Talks', type: 'simple' },
  { 
    label: 'Advertise', 
    href: '#', 
    type: 'dropdown',
    children: [
        { label: 'Media Information 2026', href: '#', type: 'simple' }
    ]
  },
  { 
    label: 'Subscribe', 
    href: '#', 
    type: 'dropdown',
    children: [
        { label: 'Newsletter', href: '/Newslettersubscription', type: 'simple' },
        { label: 'Digital Edition', href: '/Digitalsubscription', type: 'simple' }
    ]
  },
  { label: 'Videos', href: '/VideoSection', type: 'simple' },
  { 
    label: 'Archives', 
    href: '#', 
    type: 'dropdown',
    children: [
        { label: 'PDF Archive', href: '/Archives', type: 'simple' },
        { label: 'Digital Edition Archive', href: '/DigitalArchives', type: 'simple' }
    ]
  },
  { label: 'Contact Us', href: '/Contact', type: 'simple' }
];
