import { Article, VideoItem, ReviewIssue, ProjectItem, TenderItem, OpinionItem, EventItem } from '../../types';

export const HERO_ARTICLES: Article[] = [
  {
    id: 'h1',
    title: 'PIF unit signs up Mawref to build worker residential complex in Riyadh',
    category: 'Real Estate',
    date: 'Mon, 16 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/TA/2026/02/16/TA_20260216141724.jpg',
    excerpt: 'Smart Accommodation for Residential Complexes Company, a Saudi PIF company, has signed an heads of terms (HoT) agreement with Mawref Company...' 
  },
  {
    id: 'h2',
    title: 'GAF Property unveils new design-led residential project on Al Reem Island',
    category: 'Real Estate',
    date: 'Mon, 16 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/TA/2026/02/16/TA_20260216124647.jpg',
    excerpt: 'Abu Dhabi-based GAF Property has announced the launch of Flow25, its first signature off-plan residential project on Al Reem Island.'
  },
  {
    id: 'h3',
    title: 'Havelock One completes work on Majid Al Futtaim "social jungle"',
    category: 'Interiors',
    date: 'Mon, 16 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/TA/2026/02/16/TA_20260216121130.jpg',
    excerpt: 'Havelock One has completed the full fit out of SOCO, the newest family entertainment destination by Majid Al Futtaim, now open at City Centr...'
  },
  {
    id: 'h4',
    title: 'Ohana unveils $4.1bn Manchester City Yas Residences project',
    category: 'Real Estate',
    date: 'Mon, 16 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/TA/2026/02/16/TA_20260216104300.jpg', 
    excerpt: 'UAE-based Ohana Development has announced the official launch of its AED15 billion ($4.1 billion) gated waterfront community.'
  },
  {
    id: 'h5',
    title: 'Takmeel launches landmark residential project in Dubai South',
    category: 'Real Estate',
    date: 'Mon, 16 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/TA/2026/02/16/TA_20260216174328.jpg', 
    excerpt: 'Takmeel Real Estate Development has announced the launch of Divine Elements, a landmark residential project in Dubai South.'
  }
];

export const FEATURED_ARTICLES: Article[] = [
  {
    id: 'f1',
    title: 'Riyadh: A Capital Transformation',
    category: 'Riyadh',
    date: 'Sun, 01 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129102242.jpg',
    excerpt: 'Riyadh is experiencing an unprecedented transformation in its construction and real estate sectors, driven by ambitious Vision 2030 initiatives and backed by a $1.7...'
  },
  {
    id: 'f2',
    title: 'ALUPCO’s integrated leap into end-to-end construction solutions',
    category: 'ALUPCO Integrated Solutions',
    date: 'Sun, 01 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129122718.jpg',
    excerpt: 'ALUPCO’s newly-formed Integrated Solutions vertical brings together aluminium systems, fabrication and project management under...'
  },
  {
    id: 'f3',
    title: 'Abu Dhabi’s 16-storey Earth Tower installed in 96 hours',
    category: 'Emerging Technologies',
    date: 'Sun, 01 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129130050.jpg',
    excerpt: 'Broad Group has set a benchmark for efficiency with the completion of the 16-storey Earth Tower in Abu Dhabi. Built for Eagle H...'
  },
  {
    id: 'f4',
    title: 'Machinery sector eyes Vision 2030 growth at key show',
    category: 'Heavy Equipment Connect',
    date: 'Sun, 01 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129181457.jpg',
    excerpt: 'As Saudi Arabia accelerates its industrial localisation under Vision 2030, Heavy Equipment Connect Forum and Expo (HEC 2026) wi...'
  },
  {
    id: 'f5',
    title: 'Why disability inclusion is a must in the MENA built environment',
    category: 'Focus: Inclusivity',
    date: 'Sun, 01 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129183225.jpg',
    excerpt: 'Talk of disability inclusion in the region often centres on challenges – but a new story is emerging. Across the construction i...'
  },
  {
    id: 'f6',
    title: 'Riyadh’s $8bn infrastructure overhaul: Paving the way for a global megacity',
    category: 'Roads & Bridges',
    date: 'Sun, 01 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129190328.jpg',
    excerpt: 'With the award of Package Three, the Riyadh Main and Ring Road Axes Development Program has entered a critical new phase. The l...'
  },
  {
    id: 'f7',
    title: 'How acoustics, AV, and technical design shape high-end real estate',
    category: 'MEP Services',
    date: 'Sun, 01 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129192533.jpg',
    excerpt: 'As building complexity grows, the integration of acoustics and audio-visual systems has moved from an afterthought to a core ar...'
  },
  {
    id: 'f8',
    title: 'Geberit’s CleanLine30 sets a new benchmark for minimalist drainage',
    category: 'Ceramics & Sanitary Ware',
    date: 'Sun, 01 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129200056.jpg',
    excerpt: 'Geberit raises the bar for floor-level showers with its new CleanLine30 drainage channel, marrying a minimalist stainless steel...'
  },
  {
    id: 'f9',
    title: 'UD Trucks introduces Kuzer light-duty truck to UAE',
    category: 'Just Out',
    date: 'Sun, 01 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129200911.jpg',
    excerpt: 'UD Trucks, a leading Japanese commercial vehicle solutions provider, is redefining urban logistics in the UAE with the launch...'
  },
  {
    id: 'f10',
    title: 'Dubai, a rising arbitration hub',
    category: 'Legally Bound',
    date: 'Sun, 01 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129201900.jpg',
    excerpt: 'New findings from the International Arbitration Survey underline arbitration’s continued appeal in construction and highlight...'
  },
  {
    id: 'f11',
    title: 'Masterplan ready for Bahrain’s Awali City revamp',
    category: 'Regional News',
    date: 'Sun, 01 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/29/GC_20260129202340.jpg',
    excerpt: 'His Majesty King Hamad bin Isa Al Khalifa last month (January) reviewed the proposed masterplan to redevelop Awali City, a...'
  },
  {
    id: 'f12',
    title: 'Kingdom recalibrates giga-projects: Mukaab and Trojena reassessed',
    category: 'Saudi Focus',
    date: 'Sun, 01 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130102553.jpg',
    excerpt: 'Saudi Arabia is pivoting its construction strategy, opting for a “phased reality” over initial futuristic timelines. Last month...'
  },
  {
    id: 'f13',
    title: 'Dubai Ruler launches $27.2bn expansion of DIFC',
    category: 'UAE Focus',
    date: 'Sun, 01 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130104802.jpg',
    excerpt: 'DIFC Zabeel District, a landmark expansion of Dubai International Financial Centre (DIFC), has been launched by HH Sheikh...'
  },
  {
    id: 'f14',
    title: 'Design, data and sustainability take centrestage at Big 5 Construct Saudi',
    category: 'Events',
    date: 'Sun, 01 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/GC/2026/01/30/GC_20260130111400.jpg',
    excerpt: 'Big 5 Construct Saudi closed its January edition on a high note in Riyadh wrapping up a dynamic week of sector-shaping dialogue...'
  },
  {
    id: 'f15',
    title: 'Tenders',
    category: 'Tenders',
    date: 'Sun, 01 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/GC/2026/02/01/GC_20260201081233.jpg',
    excerpt: 'BAHRAINDetails for the following tenders can be obtained from the Tenders Board, Arcapita Building, Ground Floor, Building 551...'
  }
];

export const TRADE_NEWS: Article[] = [
  {
    id: 'tn1',
    title: 'Nemetschek inks strategic partnership with leading Saudi FM body',
    category: 'Technology',
    date: 'Mon, 16 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/TA/2026/02/16/TA_20260216121631.jpg',
    excerpt: 'Nemetschek, a leading software provider for the architecture, engineering, construction and operations (AEC/O) industry, has signed a strate...'
  },
  {
    id: 'tn2',
    title: 'Red Sea Global opens new adventure, entertainment district ADRENA',
    category: 'Tourism',
    date: 'Mon, 16 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/TA/2026/02/16/TA_20260216092121.jpg',
    excerpt: 'Red Sea Global (RSG), the developer behind The Red Sea and AMAALA, has announced the launch of Adrena, a new adventure and entertainment dis...'
  },
  {
    id: 'tn3',
    title: 'GCC real estate markets to continue upward momentum in H1 2026: report',
    category: 'Real Estate',
    date: 'Mon, 16 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/TA/2026/02/16/TA_20260216081844.jpg',
    excerpt: 'The GCC real estate market is poised to sustain its upward trajectory into the first half of 2026, building on strong momentum recorded in t...'
  },
  {
    id: 'tn4',
    title: 'Modon, Medlog in deal to set-up integrated logistics zone in Jeddah',
    category: 'Logistics',
    date: 'Sun, 15 Feb 2026',
    imageUrl: 'https://img.tradearabia.com//source/TA/2026/02/15/TA_20260215195640.jpg',
    excerpt: 'The Saudi Authority for Industrial Cities and Technology Zones (Modon) has sealed an agreement with Medlog, the logistics arm of Mediterrane...'
  }
];

export const VIDEOS: VideoItem[] = [
  {
    id: 'v1',
    title: 'GC Interview with Ahmed Alkooheji, Director of Corporate Services at Saudi Diesel Equipment',
    thumbnail: 'https://i.ytimg.com/vi/N0_7cg0deww/hqdefault.jpg',
    duration: '04:58',
    embedUrl: 'https://www.youtube-nocookie.com/embed/N0_7cg0deww'
  },
  {
    id: 'v2',
    title: 'GC Interview with Faisal Kanaan, CEO of Najm Al Jazira Industrial Holding Co.',
    thumbnail: 'https://i.ytimg.com/vi/Y_WfHM9uxUQ/default.jpg',
    duration: '02:52',
    embedUrl: 'https://www.youtube-nocookie.com/embed/Y_WfHM9uxUQ'
  },
  {
    id: 'v3',
    title: 'GC interview with Abdulrahman Hammami of Teef Najd Contracting Company',
    thumbnail: 'https://i.ytimg.com/vi/0WPHlrA1d9k/default.jpg',
    duration: '01:25',
    embedUrl: 'https://www.youtube-nocookie.com/embed/0WPHlrA1d9k'
  },
  {
    id: 'v4',
    title: 'GC interview with Khaled Abdel-Moneim, CEO of ALUPCO',
    thumbnail: 'https://i.ytimg.com/vi/JgLavBA1SAQ/default.jpg',
    duration: '23:43',
    embedUrl: 'https://www.youtube-nocookie.com/embed/JgLavBA1SAQ'
  },
  {
    id: 'v5',
    title: 'GC interview with Khaled Abdel-Moneim, CEO of ALUPCO [AR]',
    thumbnail: 'https://i.ytimg.com/vi/uxZkHdotag4/default.jpg',
    duration: '09:55',
    embedUrl: 'https://www.youtube-nocookie.com/embed/uxZkHdotag4'
  }
];

export const REVIEWS_DATA: ReviewIssue[] = [
    { label: 'GCJan25.pdf', url: 'https://gulfconstructiononline.com//Reviews/GCJan25.pdf' },
    { label: 'GCDec24.pdf', url: 'https://gulfconstructiononline.com//Reviews/GCDec24.pdf' },
    { label: 'GCNov24.pdf', url: 'https://gulfconstructiononline.com//Reviews/GCNov24.pdf' },
    { label: 'GCOct24.pdf', url: 'https://gulfconstructiononline.com//Reviews/GCOct24.pdf' },
    { label: 'GCSep24.pdf', url: 'https://gulfconstructiononline.com//Reviews/GCSep24.pdf' },
    { label: 'GCAug24.pdf', url: 'https://gulfconstructiononline.com//Reviews/GCAug24.pdf' },
    { label: 'GCJuly24.pdf', url: 'https://gulfconstructiononline.com//Reviews/GCJuly24.pdf' },
    { label: 'GCJune24.pdf', url: 'https://gulfconstructiononline.com//Reviews/GCJune24.pdf' },
    { label: 'GCMay24.pdf', url: 'https://gulfconstructiononline.com//Reviews/GCMay24.pdf' },
    { label: 'GCApr24.pdf', url: 'https://gulfconstructiononline.com//Reviews/GCApr24.pdf' },
    { label: 'GCMar24.pdf', url: 'https://gulfconstructiononline.com//Reviews/GCMar24.pdf' },
    { label: 'GCFeb24.pdf', url: 'https://gulfconstructiononline.com//Reviews/GCFeb24.pdf' },
    { label: 'GCJan24.pdf', url: 'https://gulfconstructiononline.com//Reviews/GCJan24.pdf' },
];

export const PROJECTS: ProjectItem[] = [];
export const TENDERS: TenderItem[] = [];
export const OPINIONS: OpinionItem[] = [];
export const EVENTS: EventItem[] = [];
