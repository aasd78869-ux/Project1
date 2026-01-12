
import React from 'react';
import { Attraction, Language } from './types';

export const TRANSLATIONS: Record<string, Record<Language, string>> = {
  navHome: { AR: 'الرئيسية', EN: 'Home', PH: 'Home' },
  navIslands: { AR: 'الجزر السياحية', EN: 'Islands', PH: 'Mga Isla' },
  navManila: { AR: 'أحياء مانيلا', EN: 'Manila Districts', PH: 'Maynila' },
  navShopping: { AR: 'التسوق والمولات', EN: 'Shopping', PH: 'Pamimili' },
  navDining: { AR: 'مطاعم عربية', EN: 'Dining', PH: 'Kainan' },
  navActivities: { AR: 'الأنشطة والفعاليات', EN: 'Activities', PH: 'Aktibidad' },
  navTravelInfo: { AR: 'دليل المسافر', EN: 'Travel Info', PH: 'Impormasyon' },
  navBook: { AR: 'احجز الآن', EN: 'Book Now', PH: 'Mag-book' },
};

export interface HeroSlide {
  image: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    image: 'https://images.unsplash.com/photo-1542614393-3652873499f5?q=80&w=1920',
    title: { AR: 'سحر الجزر السبعة آلاف', EN: 'The Magic of 7,000 Islands', PH: 'Ganda ng Pilipinas' },
    subtitle: { AR: 'استكشف شواطئ إل نيدو ومياهها الفيروزية الصافية.', EN: 'Explore El Nido\'s crystal clear lagoons.', PH: 'El Nido.' }
  },
  {
    image: 'https://images.unsplash.com/photo-1555620146-512038753177?q=80&w=1920',
    title: { AR: 'مانيلا: مدينة المستقبل', EN: 'Manila: City of the Future', PH: 'Maynila' },
    subtitle: { AR: 'ناطحات سحاب عالمية في أرقى أحياء العاصمة BGC.', EN: 'World-class skyscrapers in BGC.', PH: 'BGC.' }
  },
  {
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1920',
    title: { AR: 'بوراكاي: الرمال البيضاء', EN: 'Boracay: White Sands', PH: 'Boracay' },
    subtitle: { AR: 'عيش تجربة الاسترخاء على أفضل شاطئ في العالم.', EN: 'Relax on the world\'s best beach.', PH: 'Boracay.' }
  },
  {
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1920',
    title: { AR: 'أضواء مانيلا ليلاً', EN: 'Manila Night Lights', PH: 'Maynila sa Gabi' },
    subtitle: { AR: 'حياة ليلية صاخبة وروح لا تنام في شوارع مكاتي.', EN: 'Vibrant nightlife in the heart of Makati.', PH: 'Makati.' }
  },
  {
    image: 'https://images.unsplash.com/photo-1624391671018-b27b4097f566?q=80&w=1920',
    title: { AR: 'عجائب الطبيعة في بوهول', EN: 'Nature Wonders in Bohol', PH: 'Bohol' },
    subtitle: { AR: 'شاهد تلال الشوكولاتة الشهيرة وأصغر القرود في العالم.', EN: 'See the famous Chocolate Hills.', PH: 'Bohol.' }
  }
];

export const ISLANDS: Attraction[] = [
  {
    id: 'boracay',
    name: { AR: 'جزيرة بوراكاي (Boracay)', EN: 'Boracay Island', PH: 'Boracay' },
    description: { AR: 'أشهر جزيرة في الفلبين، تمتاز بالرمال البيضاء الناعمة والمياه الفيروزية الصافية والأنشطة الليلية الحيوية.', EN: 'Famous for its White Beach and powder-soft sand.', PH: 'Puting Buhangin.' },
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200',
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200',
      'https://images.unsplash.com/photo-1540202404-a2f29016bb5d?q=80&w=1200',
      'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?q=80&w=1200'
    ],
    location: { AR: 'أكلان (Aklan)', EN: 'Aklan', PH: 'Aklan' },
    bestFor: { AR: 'عائلات / عرسان / شباب', EN: 'Families/Couples', PH: 'Lahat' },
    activities: { AR: ['الغوص السطحي', 'التجديف الواقف', 'الإبحار الشراعي', 'الحياة الليلية'], EN: ['Snorkeling', 'Paddleboarding', 'Sailing'], PH: ['Snorkeling'] },
    category: 'ISLAND'
  },
  {
    id: 'palawan-elnido',
    name: { AR: 'إل نيدو (Palawan - El Nido)', EN: 'El Nido, Palawan', PH: 'El Nido' },
    description: { AR: 'جنة البحيرات المخفية والمنحدرات الكلسية المذهلة. تعتبر الوجهة الأفضل للباحثين عن الهدوء والمناظر الطبيعية الخلابة.', EN: 'The gateway to Bacuit Archipelago with stunning lagoons.', PH: 'Paraiso.' },
    images: [
      'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1200',
      'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?q=80&w=1200',
      'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=1200',
      'https://images.unsplash.com/photo-1512100356956-c12878394045?q=80&w=1200'
    ],
    location: { AR: 'بالوان (Palawan)', EN: 'Palawan', PH: 'Palawan' },
    bestFor: { AR: 'عرسان / مغامرين', EN: 'Couples/Adventurers', PH: 'Maganda' },
    category: 'ISLAND'
  },
  {
    id: 'cebu',
    name: { AR: 'جزيرة سيبو (Cebu)', EN: 'Cebu Island', PH: 'Cebu' },
    description: { AR: 'مزيج رائع بين التراث التاريخي والمغامرات الطبيعية مثل السباحة مع قروش الحوت وشلالات كاواسان.', EN: 'A hub of history and extreme nature adventures.', PH: 'Lungsod.' },
    images: [
      'https://images.unsplash.com/photo-1542614393-3652873499f5?q=80&w=1200',
      'https://images.unsplash.com/photo-1580540053351-e94589c37976?q=80&w=1200',
      'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=1200'
    ],
    location: { AR: 'بيسايا الوسطى', EN: 'Central Visayas', PH: 'Cebu' },
    bestFor: { AR: 'عائلات / شباب / مغامرين', EN: 'Families/Youth', PH: 'Lahat' },
    category: 'ISLAND'
  },
  {
    id: 'bohol',
    name: { AR: 'جزيرة بوهول (Bohol)', EN: 'Bohol Island', PH: 'Bohol' },
    description: { AR: 'موطن تلال الشوكولاتة الشهيرة وقرود التارسير الصغيرة. تمتاز بشواطئها الهادئة في جزيرة بانغلاو.', EN: 'Home of the Chocolate Hills and tarsiers.', PH: 'Bundok.' },
    images: [
      'https://images.unsplash.com/photo-1624391671018-b27b4097f566?q=80&w=1200',
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200',
      'https://images.unsplash.com/photo-1563297121-724f11e95085?q=80&w=1200'
    ],
    location: { AR: 'بيسايا', EN: 'Visayas', PH: 'Bohol' },
    bestFor: { AR: 'عائلات / أطفال', EN: 'Families/Kids', PH: 'Pamilya' },
    category: 'ISLAND'
  },
  {
    id: 'siargao',
    name: { AR: 'جزيرة سيارجاو (Siargao)', EN: 'Siargao Island', PH: 'Siargao' },
    description: { AR: 'عاصمة الركمجة في الفلبين، تمتاز بجو شبابي مذهل، غابات النخيل، وبحيرات مابوبونغكو.', EN: 'The surfing capital of the Philippines.', PH: 'Waves.' },
    images: [
      'https://images.unsplash.com/photo-1536733022204-78593a23a3cb?q=80&w=1200',
      'https://images.unsplash.com/photo-1555620146-512038753177?q=80&w=1200'
    ],
    location: { AR: 'سورياجاو ديل نورتي', EN: 'Surigao del Norte', PH: 'Mindanao' },
    bestFor: { AR: 'شباب / مغامرين', EN: 'Youth/Surfers', PH: 'Young' },
    category: 'ISLAND'
  },
  {
    id: 'bantayan',
    name: { AR: 'جزيرة بانتايان (Bantayan)', EN: 'Bantayan Island', PH: 'Bantayan' },
    description: { AR: 'جزيرة هادئة جداً بشواطئ رملية ممتدة، مثالية للهروب من ضجيج المدن.', EN: 'Peaceful getaway with long sandbars.', PH: 'Tahimik.' },
    images: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200'],
    location: { AR: 'شمال سيبو', EN: 'North Cebu', PH: 'Cebu' },
    bestFor: { AR: 'استجمام / هدوء', EN: 'Relaxation', PH: 'Tahimik' },
    category: 'ISLAND'
  },
  {
    id: 'camiguin',
    name: { AR: 'جزيرة كاميغوين (Camiguin)', EN: 'Camiguin Island', PH: 'Camiguin' },
    description: { AR: 'الجزيرة المولودة من النار، تضم 7 براكين وينابيع حارة وباردة مذهلة.', EN: 'The island born of fire with volcanoes and hot springs.', PH: 'Bulkan.' },
    images: ['https://images.unsplash.com/photo-1552083375-1447ce886485?q=80&w=1200'],
    location: { AR: 'مينداناو الشمالية', EN: 'Northern Mindanao', PH: 'Mindanao' },
    bestFor: { AR: 'عشاق الطبيعة', EN: 'Nature Lovers', PH: 'Nature' },
    category: 'ISLAND'
  },
  {
    id: 'samal',
    name: { AR: 'جزيرة سامال (Samal Island)', EN: 'Samal Island', PH: 'Samal' },
    description: { AR: 'قريبة جداً من مدينة دافاو، تضم منتجعات فاخرة وشواطئ جميلة هادئة.', EN: 'Close to Davao City with luxury resorts.', PH: 'Davao.' },
    images: ['https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=1200'],
    location: { AR: 'دافاو ديل نورتي', EN: 'Davao del Norte', PH: 'Mindanao' },
    bestFor: { AR: 'عائلات / استجمام', EN: 'Families/Resorts', PH: 'Pamilya' },
    category: 'ISLAND'
  }
];

export const MANILA_DISTRICTS: Attraction[] = [
  {
    id: 'bgc',
    name: { AR: 'بي جي سي (Bonifacio Global City)', EN: 'BGC', PH: 'BGC' },
    description: { AR: 'الحي الأكثر حداثة وتطوراً، يضم ناطحات سحاب، مراكز تسوق راقية، ومطاعم عالمية وفن الشوارع.', EN: 'The most modern financial district.', PH: 'BGC.' },
    images: [
      'https://images.unsplash.com/photo-1555620146-512038753177?q=80&w=1200',
      'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=1200'
    ],
    location: { AR: 'تاغويغ، مانيلا', EN: 'Taguig, Manila', PH: 'Taguig' },
    bestFor: { AR: 'تسوق / سكن فاخر / عائلات', EN: 'Luxury/Shopping', PH: 'Lahat' },
    category: 'MANILA'
  },
  {
    id: 'makati',
    name: { AR: 'حي ماكاتي (Makati City)', EN: 'Makati', PH: 'Makati' },
    description: { AR: 'المركز المالي للفلبين، يضم أفخم الفنادق العالمية والمجمعات التجارية مثل قرين بيلت.', EN: 'Financial heart of PH with premium malls.', PH: 'Negosyo.' },
    images: ['https://images.unsplash.com/photo-1540611025311-01df3cef54b5?q=80&w=1200'],
    location: { AR: 'ماكاتي، مانيلا', EN: 'Makati, Manila', PH: 'Makati' },
    bestFor: { AR: 'رجال أعمال / تسوق', EN: 'Business/Shopping', PH: 'Negosyo' },
    category: 'MANILA'
  },
  {
    id: 'manila-bay',
    name: { AR: 'منطقة خليج مانيلا (Manila Bay Area)', EN: 'Manila Bay Area', PH: 'Manila Bay' },
    description: { AR: 'تشتهر بأجمل غروب شمس ومول أوف آسيا ومدينة الترفيه التي تضم أفخم الكازينوهات والمنتجعات.', EN: 'Famous for sunsets and Mall of Asia.', PH: 'Sunset.' },
    images: ['https://images.unsplash.com/photo-1523473827533-2a64d0d36748?q=80&w=1200'],
    location: { AR: 'باساي، مانيلا', EN: 'Pasay, Manila', PH: 'Pasay' },
    bestFor: { AR: 'عائلات / ترفيه', EN: 'Families/Fun', PH: 'Pamilya' },
    category: 'MANILA'
  },
  {
    id: 'ortigas',
    name: { AR: 'حي أورتيغاس (Ortigas Center)', EN: 'Ortigas Center', PH: 'Ortigas' },
    description: { AR: 'منطقة تجارية مركزية تضم مولات ضخمة مثل إس إم ميجامول وبوديوم.', EN: 'Business district with huge malls.', PH: 'Shopping.' },
    images: ['https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200'],
    location: { AR: 'باسيغ / ماندالويونغ', EN: 'Pasig/Mandaluyong', PH: 'Pasig' },
    bestFor: { AR: 'تسوق / عمل', EN: 'Shopping/Work', PH: 'Shopping' },
    category: 'MANILA'
  },
  {
    id: 'quezon-city',
    name: { AR: 'كيزون سيتي (Quezon City)', EN: 'Quezon City', PH: 'QC' },
    description: { AR: 'أكبر مدينة في مانيلا الكبرى، تضم حدائق واسعة ومراكز حكومية ومولات متنوعة.', EN: 'The largest city in Metro Manila.', PH: 'QC.' },
    images: ['https://images.unsplash.com/photo-1544124499-58912cbddaad?q=80&w=1200'],
    location: { AR: 'شمال مانيلا', EN: 'North Manila', PH: 'QC' },
    bestFor: { AR: 'عائلات / استكشاف محلي', EN: 'Families/Local', PH: 'Lahat' },
    category: 'MANILA'
  }
];

export const SHOPPING: Attraction[] = [
  {
    id: 'sm-moa',
    name: { AR: 'إس إم مول أوف آسيا (SM MOA)', EN: 'SM Mall of Asia', PH: 'MOA' },
    description: { AR: 'من أكبر المولات في العالم، يضم صالة تزلج، آيماكس، ومدينة ملاهي خارجية مطلة على البحر.', EN: 'One of the largest malls in the world.', PH: 'Napakalaki.' },
    images: ['https://images.unsplash.com/photo-1540611025311-01df3cef54b5?q=80&w=1200'],
    location: { AR: 'باساي، مانيلا', EN: 'Pasay', PH: 'Pasay' },
    bestFor: { AR: 'كل شيء', EN: 'Everything', PH: 'Lahat' },
    category: 'SHOPPING',
    city: 'Manila'
  },
  {
    id: 'greenbelt',
    name: { AR: 'قرين بيلت (Greenbelt)', EN: 'Greenbelt Mall', PH: 'Greenbelt' },
    description: { AR: 'مول فاخر في ماكاتي يجمع بين الماركات العالمية والحدائق المائية والمقاهي الراقية.', EN: 'High-end shopping in a park setting.', PH: 'Sosyal.' },
    images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200'],
    location: { AR: 'ماكاتي، مانيلا', EN: 'Makati', PH: 'Makati' },
    bestFor: { AR: 'ماركات عالمية / فخامة', EN: 'Luxury Brands', PH: 'Sosyal' },
    category: 'SHOPPING',
    city: 'Manila'
  },
  {
    id: 'venice-canal',
    name: { AR: 'فينيس قراند كانال (Venice Canal)', EN: 'Venice Grand Canal Mall', PH: 'Venice' },
    description: { AR: 'مصمم على طراز مدينة فينيسيا الإيطالية، يمكنك ركوب الجندول والتسوق في أجواء رومانسية.', EN: 'Venice-inspired mall with gondola rides.', PH: 'Venice.' },
    images: ['https://images.unsplash.com/photo-1523473827533-2a64d0d36748?q=80&w=1200'],
    location: { AR: 'ماكينلي هيل، مانيلا', EN: 'Taguig', PH: 'Taguig' },
    bestFor: { AR: 'تصوير / عرسان', EN: 'Photos/Couples', PH: 'Maganda' },
    category: 'SHOPPING',
    city: 'Manila'
  },
  {
    id: 'greenhills',
    name: { AR: 'مركز قرين هيلز (Greenhills)', EN: 'Greenhills Shopping Center', PH: 'Greenhills' },
    description: { AR: 'أشهر سوق للإلكترونيات والملابس المقلدة واللؤلؤ الفلبيني الطبيعي بأسعار تنافسية.', EN: 'Best place for electronics and pearls.', PH: 'Mura.' },
    images: ['https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200'],
    location: { AR: 'سان خوان، مانيلا', EN: 'San Juan', PH: 'San Juan' },
    bestFor: { AR: 'لؤلؤ / إلكترونيات', EN: 'Pearls/Electronics', PH: 'Mura' },
    category: 'MARKET',
    city: 'Manila'
  }
];

export const RESTAURANTS: Attraction[] = [
  {
    id: 'shawarma-snack-center',
    name: { AR: 'شاورما سناك سنتر (SSC)', EN: 'Shawarma Snack Center', PH: 'SSC' },
    description: { AR: 'أقدم وأشهر مطعم عربي في مانيلا، يقدم الأطباق العربية والخليجية الأصلية وحلال 100%.', EN: 'Famous Arabic restaurant in Manila.', PH: 'Masarap.' },
    images: ['https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=1200'],
    location: { AR: 'إرميتا، مانيلا', EN: 'Ermita, Manila', PH: 'Manila' },
    bestFor: { AR: 'طعام حلال / جلسات عربية', EN: 'Halal/Arabic Food', PH: 'Kainan' },
    category: 'RESTAURANT',
    halal: true,
    cuisine: 'Arabic/Gulf'
  },
  {
    id: 'hosseins',
    name: { AR: 'مطعم حسين (Hossein\'s)', EN: 'Hossein\'s Persian Kebab', PH: 'Hossein' },
    description: { AR: 'مطعم فارسي وهندي راقي يقدم المشويات الفاخرة في قلب ماكاتي.', EN: 'Premium Persian and Indian cuisine.', PH: 'Makati.' },
    images: ['https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?q=80&w=1200'],
    location: { AR: 'ماكاتي، مانيلا', EN: 'Makati', PH: 'Makati' },
    bestFor: { AR: 'عشاء فاخر', EN: 'Fine Dining', PH: 'Masarap' },
    category: 'RESTAURANT',
    halal: true,
    cuisine: 'Persian/Indian'
  },
  {
    id: 'mister-kabab',
    name: { AR: 'مستر كباب (Mister Kabab)', EN: 'Mister Kabab', PH: 'Kebab' },
    description: { AR: 'سلسلة مطاعم حلال شهيرة ومنتشرة تقدم كباب بأسعار ممتازة.', EN: 'Popular halal kebab chain.', PH: 'Mura.' },
    images: ['https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200'],
    location: { AR: 'كيزون سيتي / مانيلا', EN: 'Multiple locations', PH: 'QC' },
    bestFor: { AR: 'وجبات سريعة حلال', EN: 'Halal Fast Food', PH: 'Masarap' },
    category: 'RESTAURANT',
    halal: true,
    cuisine: 'Middle Eastern'
  }
];

export const ACTIVITIES: Attraction[] = [
  {
    id: 'canyoneering-cebu',
    name: { AR: 'مغامرة الكانيرونينج (Canyoneering)', EN: 'Cebu Canyoneering', PH: 'Canyoneering' },
    description: { AR: 'مغامرة القفز من الشلالات والسباحة في الأنهار الجبلية في شلالات كاواسان بسيبو.', EN: 'Adventure through canyons and waterfalls.', PH: 'Kawasan.' },
    images: ['https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=1200'],
    location: { AR: 'شلالات كاواسان، سيبو', EN: 'Kawasan Falls, Cebu', PH: 'Cebu' },
    bestFor: { AR: 'شباب / مغامرين', EN: 'Adventurers', PH: 'Young' },
    category: 'ACTIVITY'
  },
  {
    id: 'oslob-whale-shark',
    name: { AR: 'السباحة مع قروش الحوت (Oslob)', EN: 'Whale Shark Swimming', PH: 'Oslob' },
    description: { AR: 'تجربة فريدة للسباحة بالقرب من أضخم الأسماك في العالم في أوسلوب بسيبو.', EN: 'Unique experience with whale sharks.', PH: 'Oslob.' },
    images: ['https://images.unsplash.com/photo-1542614393-3652873499f5?q=80&w=1200'],
    location: { AR: 'أوسلوب، سيبو', EN: 'Oslob, Cebu', PH: 'Cebu' },
    bestFor: { AR: 'عشاق الطبيعة / عائلات', EN: 'Nature Lovers', PH: 'Lahat' },
    category: 'ACTIVITY'
  }
];

export const TRAVEL_GUIDE = {
  visa: { AR: 'أغلب مواطني دول الخليج لا يحتاجون فيزا مسبقة لمدة 30 يوماً.', EN: 'Most Gulf citizens don\'t need a visa for 30 days.' },
  currency: { AR: 'العملة هي البيسو الفلبيني (PHP). 1 دولار = 56 بيسو تقريباً.', EN: 'Currency is PHP. 1 USD = 56 PHP.' },
  weather: { AR: 'أفضل وقت للزيارة من ديسمبر إلى مايو (الموسم الجاف).', EN: 'Best time to visit is Dec to May.' }
};

export const ICONS = {
  Island: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2z"/><path d="M12 8v4l3 3"/></svg>,
  Chat: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  Check: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
};
