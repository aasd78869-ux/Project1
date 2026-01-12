
import React, { useState, useEffect } from 'react';
import { ViewState, Language, Attraction } from './types';
import { 
  TRANSLATIONS, ISLANDS, MANILA_DISTRICTS, SHOPPING, RESTAURANTS, ACTIVITIES, TRAVEL_GUIDE, ICONS, HERO_SLIDES 
} from './constants';
import { getChatbotResponse } from './geminiService';

// --- Components ---

const PHLogo = () => (
  <div className="flex items-center gap-2 cursor-pointer group">
    <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-gray-100 group-hover:scale-110 transition-transform">
      <div className="relative w-6 h-6 md:w-8 md:h-8">
        <div className="absolute inset-0 bg-blue-600 rounded-full opacity-20 animate-ping"></div>
        <svg viewBox="0 0 100 100" className="w-full h-full relative z-10">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#0038A8" strokeWidth="2" />
          <circle cx="50" cy="50" r="15" fill="#FCD116" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <rect key={deg} x="48" y="20" width="4" height="15" fill="#FCD116" transform={`rotate(${deg} 50 50)`} />
          ))}
        </svg>
      </div>
    </div>
    <div className="flex flex-col">
      <span className="text-lg md:text-xl font-black text-blue-900 leading-none">MABUHAY</span>
      <span className="text-[8px] md:text-[10px] font-bold text-red-600 tracking-widest uppercase">Philippines</span>
    </div>
  </div>
);

const SectionHeader: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
  <div className="text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
    <h2 className="text-3xl font-black text-blue-900 mb-4">{title}</h2>
    <div className="w-20 h-1.5 bg-red-600 mx-auto rounded-full mb-4"></div>
    <p className="text-gray-500 max-w-2xl mx-auto font-medium">{subtitle}</p>
  </div>
);

const Card: React.FC<{ item: Attraction; onBook: () => void }> = ({ item, onBook }) => {
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden group hover:shadow-2xl transition-all hover:-translate-y-2">
      <div className="relative h-72 overflow-hidden">
        <img 
          src={item.images[activeImg]} 
          className="w-full h-full object-cover transition duration-700 group-hover:scale-105" 
          alt={item.name.AR} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
        
        {/* Image Indicators */}
        {item.images.length > 1 && (
          <div className="absolute bottom-4 left-4 flex gap-1.5 z-20">
            {item.images.map((_, idx) => (
              <button 
                key={idx}
                onClick={(e) => { e.stopPropagation(); setActiveImg(idx); }}
                className={`w-2 h-2 rounded-full transition-all ${idx === activeImg ? 'bg-white w-4' : 'bg-white/40'}`}
              />
            ))}
          </div>
        )}

        <div className="absolute bottom-6 right-6 left-6 flex justify-between items-end z-10">
          <div className="text-white text-right">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-red-600 px-3 py-1 rounded-full mb-2 inline-block">
              {item.location.AR}
            </span>
            <h3 className="text-xl font-bold">{item.name.AR}</h3>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-4 text-right">
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 font-medium min-h-[4.5rem]">
          {item.description.AR}
        </p>
        
        {item.activities && (
          <div className="flex flex-wrap gap-2 justify-end">
            {item.activities.AR?.map((act, i) => (
              <span key={i} className="text-[9px] font-bold text-blue-900 bg-blue-50 px-2 py-1 rounded-md">
                • {act}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2 pt-4 border-t border-gray-50 justify-between">
           {item.halal && (
             <span className="text-[10px] font-bold text-green-600 bg-green-50 px-3 py-1 rounded-lg flex items-center gap-1">
               <ICONS.Check /> حلال
             </span>
           )}
          <span className="text-[10px] font-bold text-gray-400">
            يناسب: {item.bestFor.AR}
          </span>
        </div>
        <button 
          onClick={onBook}
          className="w-full bg-blue-900 text-white py-4 rounded-2xl font-bold text-sm hover:bg-red-600 transition shadow-lg active:scale-95"
        >
          حجز مباشر
        </button>
      </div>
    </div>
  );
};

const HeroSlider: React.FC<{ navigateTo: (v: ViewState) => void }> = ({ navigateTo }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[85vh] bg-blue-900 flex items-center justify-center overflow-hidden">
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img 
            src={slide.image} 
            className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay scale-110 transition-transform duration-[5000ms] ease-linear"
            style={{ transform: index === current ? 'scale(1)' : 'scale(1.1)' }}
            alt={slide.title.AR} 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/20 to-transparent"></div>
          
          <div className="relative z-10 container mx-auto px-4 h-full flex flex-col items-center justify-center text-center">
            <h1 className={`text-4xl lg:text-7xl font-black text-white mb-6 drop-shadow-2xl leading-tight transition-all duration-700 delay-300 ${
              index === current ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
              {slide.title.AR.split(':').length > 1 ? (
                <>
                  {slide.title.AR.split(':')[0]} <br />
                  <span className="text-red-500">{slide.title.AR.split(':')[1]}</span>
                </>
              ) : slide.title.AR}
            </h1>
            <p className={`text-white/80 text-lg lg:text-xl max-w-3xl mx-auto mb-10 font-medium leading-relaxed px-4 transition-all duration-700 delay-500 ${
              index === current ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
              {slide.subtitle.AR}
            </p>
            <div className={`flex flex-col sm:flex-row gap-6 justify-center px-4 transition-all duration-700 delay-700 ${
              index === current ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
              <button 
                onClick={() => navigateTo('BOOKING')}
                className="bg-red-600 text-white px-12 py-5 rounded-[2rem] text-lg font-black shadow-2xl shadow-red-500/30 hover:scale-105 transition-all active:scale-95"
              >
                صمم برنامجك الآن
              </button>
              <button 
                onClick={() => navigateTo('ISLANDS')}
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-12 py-5 rounded-[2rem] text-lg font-black hover:bg-white/20 transition-all"
              >
                استكشف الجزر
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Slider Controls */}
      <div className="absolute bottom-10 flex gap-4 z-30">
        {HERO_SLIDES.map((_, idx) => (
          <button 
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full transition-all ${idx === current ? 'bg-red-600 w-10' : 'bg-white/40'}`}
          />
        ))}
      </div>
    </section>
  );
};

const CurrencyCalcView: React.FC = () => {
  const [amount, setAmount] = useState<string>('1');
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [result, setResult] = useState<number>(0);

  // أسعار صرف تقريبية
  const rates: Record<string, number> = {
    'USD': 56.25,
    'SAR': 15.00,
    'AED': 15.31,
    'KWD': 183.15,
    'QAR': 15.45,
    'PHP': 1
  };

  useEffect(() => {
    const val = parseFloat(amount) || 0;
    setResult(val * rates[fromCurrency]);
  }, [amount, fromCurrency]);

  return (
    <div className="py-24 container mx-auto px-4 text-right animate-in fade-in duration-700">
      <SectionHeader title="حاسبة العملة الفلبينية" subtitle="حول ميزانيتك من العملات العربية والعالمية إلى البيسو الفلبيني فوراً" />
      <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-gray-50">
        <div className="space-y-8">
          <div className="space-y-4">
            <label className="block text-sm font-bold text-gray-500">المبلغ بالعملة الأجنبية</label>
            <div className="flex gap-4">
              <input 
                type="number" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)}
                className="flex-grow p-5 bg-gray-50 rounded-2xl text-xl font-bold outline-none border-2 border-transparent focus:border-blue-100 transition text-right" 
                placeholder="0.00"
              />
              <select 
                value={fromCurrency} 
                onChange={(e) => setFromCurrency(e.target.value)}
                className="p-5 bg-blue-900 text-white rounded-2xl font-bold outline-none cursor-pointer"
              >
                <option value="USD">USD (دولار)</option>
                <option value="SAR">SAR (ريال سعودي)</option>
                <option value="AED">AED (درهم إماراتي)</option>
                <option value="KWD">KWD (دينار كويتي)</option>
                <option value="QAR">QAR (ريال قطري)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="w-12 h-12 bg-red-50 text-red-600 rounded-full flex items-center justify-center text-2xl font-bold shadow-sm">↓</div>
          </div>

          <div className="bg-blue-50 p-8 rounded-[2.5rem] text-center space-y-2">
            <span className="text-gray-400 font-bold text-sm uppercase tracking-widest">المبلغ المقابل بالبيسو</span>
            <div className="text-4xl md:text-5xl font-black text-blue-900 flex items-center justify-center gap-3">
              {result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              <span className="text-xl text-red-600">PHP</span>
            </div>
          </div>

          <p className="text-[10px] text-gray-400 text-center font-bold italic">
            * أسعار الصرف تقريبية وقد تختلف عند محلات الصرافة والبنك. (1 USD ≈ 56.25 PHP)
          </p>
        </div>
      </div>
    </div>
  );
};

const AboutUsView: React.FC = () => (
  <div className="py-24 container mx-auto px-4 text-right animate-in fade-in duration-700">
    <SectionHeader title="من نحن" subtitle="تعرف على فريق مابوهاي ورحلتنا في عالم السياحة الفلبينية" />
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">رؤيتنا</h3>
          <p className="text-gray-600 leading-relaxed font-medium">
            تأسست "مابوهاي" لتكون الجسر السياحي الأول الذي يربط المسافر العربي بجمال الفلبين الساحر. نحن نؤمن بأن السفر ليس مجرد زيارة مكان، بل هو تجربة إنسانية وثقافية متكاملة. نهدف لتوفير أدق المعلومات والخدمات الاحترافية لضمان رحلة آمنة وممتعة.
          </p>
        </div>
        <img src="https://images.unsplash.com/photo-1542614393-3652873499f5?q=80&w=600" className="rounded-[3rem] shadow-xl order-1 md:order-2" alt="About PH" />
      </div>
      <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-50">
        <h3 className="text-2xl font-bold text-blue-900 mb-6">لماذا مابوهاي؟</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <span className="text-4xl">🏢</span>
            <h4 className="font-bold text-blue-900">خبراء محليون</h4>
            <p className="text-sm text-gray-500">فريقنا يسكن الفلبين ويعرف أدق تفاصيلها وخفاياها.</p>
          </div>
          <div className="space-y-2">
            <span className="text-4xl">🌍</span>
            <h4 className="font-bold text-blue-900">ثقافة عربية</h4>
            <p className="text-sm text-gray-500">نفهم احتياجات السائح العربي من حيث الطعام الحلال والخصوصية.</p>
          </div>
          <div className="space-y-2">
            <span className="text-4xl">💎</span>
            <h4 className="font-bold text-blue-900">جودة استثنائية</h4>
            <p className="text-sm text-gray-500">نختار أفضل الفنادق والمنتجعات بعناية فائقة لضمان راحتكم.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const PrivacyPolicyView: React.FC = () => (
  <div className="py-24 container mx-auto px-4 text-right animate-in fade-in duration-700">
    <SectionHeader title="سياسة الخصوصية" subtitle="كيف نحمي بياناتك ونحافظ على خصوصيتك في مابوهاي" />
    <div className="max-w-4xl mx-auto bg-white p-10 md:p-16 rounded-[4rem] shadow-xl border border-gray-50 space-y-8">
      <section className="space-y-4">
        <h3 className="text-xl font-bold text-blue-900">1. جمع المعلومات</h3>
        <p className="text-gray-600 leading-relaxed font-medium">
          نقوم بجمع المعلومات التي تقدمها لنا طواعية عند ملء نموذج الحجز أو التواصل مع البوت الذكي، وتشمل الاسم، رقم الهاتف، والبريد الإلكتروني، وذلك بهدف تقديم خدمة سياحية مخصصة لك.
        </p>
      </section>
      <section className="space-y-4">
        <h3 className="text-xl font-bold text-blue-900">2. استخدام البيانات</h3>
        <p className="text-gray-600 leading-relaxed font-medium">
          تُستخدم بياناتك فقط لأغراض التخطيط لرحلتك، التواصل معك عبر الواتساب لتأكيد الحجوزات، وتحسين تجربة المستخدم على موقعنا. لا نقوم ببيع أو مشاركة بياناتك مع أطراف ثالثة لأغراض تسويقية.
        </p>
      </section>
      <section className="space-y-4">
        <h3 className="text-xl font-bold text-blue-900">3. أمن المعلومات</h3>
        <p className="text-gray-600 leading-relaxed font-medium">
          نحن نطبق إجراءات أمنية تقنية وتنظيمية لحماية بياناتك الشخصية من الوصول غير المصرح به أو الكشف عنها أو تغييرها.
        </p>
      </section>
      <section className="space-y-4">
        <h3 className="text-xl font-bold text-blue-900">4. التواصل معنا</h3>
        <p className="text-gray-600 leading-relaxed font-medium">
          إذا كانت لديك أي استفسارات حول سياسة الخصوصية الخاصة بنا، يرجى التواصل معنا عبر البريد الإلكتروني: info@mabuhay.travel
        </p>
      </section>
    </div>
  </div>
);

export default function App() {
  const [view, setView] = useState<ViewState>('HOME');
  const [prevView, setPrevView] = useState<ViewState>('HOME');
  const [lang, setLang] = useState<Language>('AR');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigateTo = (newView: ViewState) => {
    setPrevView(view);
    setView(newView);
    setIsMenuOpen(false);
  };

  const goBack = () => {
    setView(prevView);
    setPrevView('HOME');
  };

  useEffect(() => {
    document.documentElement.dir = lang === 'AR' ? 'rtl' : 'ltr';
    window.scrollTo(0, 0);
  }, [view, lang]);

  return (
    <div className="min-h-screen bg-[#F8FAFF] font-['Cairo']">
      {/* Navigation */}
      <nav className="sticky top-0 z-[100] bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-4 py-3 md:py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            {view !== 'HOME' && (
              <button 
                onClick={goBack}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-xl text-xs font-bold transition active:scale-90"
              >
                <span className="text-lg">←</span> عودة
              </button>
            )}
            <div onClick={() => navigateTo('HOME')}>
              <PHLogo />
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <button onClick={() => navigateTo('HOME')} className={`text-sm font-bold transition ${view === 'HOME' ? 'text-red-600' : 'text-gray-500 hover:text-blue-900'}`}>الرئيسية</button>
            <button onClick={() => navigateTo('ISLANDS')} className={`text-sm font-bold transition ${view === 'ISLANDS' ? 'text-red-600' : 'text-gray-500 hover:text-blue-900'}`}>الجزر</button>
            <button onClick={() => navigateTo('MANILA')} className={`text-sm font-bold transition ${view === 'MANILA' ? 'text-red-600' : 'text-gray-500 hover:text-blue-900'}`}>مانيلا</button>
            <button onClick={() => navigateTo('CURRENCY_CALC')} className={`text-sm font-bold transition ${view === 'CURRENCY_CALC' ? 'text-red-600' : 'text-gray-500 hover:text-blue-900'}`}>حاسبة العملة</button>
            <button onClick={() => navigateTo('SHOPPING')} className={`text-sm font-bold transition ${view === 'SHOPPING' ? 'text-red-600' : 'text-gray-500 hover:text-blue-900'}`}>التسوق</button>
            <button onClick={() => navigateTo('RESTAURANTS')} className={`text-sm font-bold transition ${view === 'RESTAURANTS' ? 'text-red-600' : 'text-gray-500 hover:text-blue-900'}`}>المطاعم</button>
            <button onClick={() => navigateTo('TRAVEL_INFO')} className={`text-sm font-bold transition ${view === 'TRAVEL_INFO' ? 'text-red-600' : 'text-gray-500 hover:text-blue-900'}`}>دليل السفر</button>
            <button onClick={() => navigateTo('BOOKING')} className="bg-red-600 text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-xl shadow-red-100 hover:scale-105 active:scale-95 transition">احجز رحلتك</button>
          </div>

          <button className="lg:hidden text-blue-900 p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[110] bg-white p-6 animate-in slide-in-from-right duration-300">
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <PHLogo />
            <button onClick={() => setIsMenuOpen(false)} className="text-blue-900 text-3xl font-light bg-gray-50 w-10 h-10 rounded-full flex items-center justify-center">&times;</button>
          </div>
          <div className="flex flex-col gap-5 text-right overflow-y-auto max-h-[70vh]">
            <button onClick={() => navigateTo('HOME')} className="text-xl font-bold text-blue-900 border-b border-gray-50 pb-2">القائمة الرئيسية</button>
            <button onClick={() => navigateTo('CURRENCY_CALC')} className="text-xl font-bold text-blue-900 border-b border-gray-50 pb-2">حاسبة العملة الفلبينية</button>
            <button onClick={() => navigateTo('ISLANDS')} className="text-xl font-bold text-blue-900 border-b border-gray-50 pb-2">الجزر السياحية</button>
            <button onClick={() => navigateTo('MANILA')} className="text-xl font-bold text-blue-900 border-b border-gray-50 pb-2">أجمل أحياء مانيلا</button>
            <button onClick={() => navigateTo('ACTIVITIES')} className="text-xl font-bold text-blue-900 border-b border-gray-50 pb-2">الأنشطة والفعاليات</button>
            <button onClick={() => navigateTo('SHOPPING')} className="text-xl font-bold text-blue-900 border-b border-gray-50 pb-2">التسوق والمولات</button>
            <button onClick={() => navigateTo('RESTAURANTS')} className="text-xl font-bold text-blue-900 border-b border-gray-50 pb-2">المطاعم العربية</button>
            <button onClick={() => navigateTo('TRAVEL_INFO')} className="text-xl font-bold text-blue-900 border-b border-gray-50 pb-2">معلومات السفر</button>
            <button onClick={() => navigateTo('BOOKING')} className="bg-red-600 text-white py-5 rounded-3xl text-lg font-black shadow-xl mt-4">احجز رحلتك الآن</button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="min-h-screen">
        {view === 'HOME' && <HomeView navigateTo={navigateTo} />}
        {view === 'ISLANDS' && <AttractionListView title="أشهر جزر الفلبين" subtitle="نقدم لك قائمة شاملة بأجمل الوجهات البحرية والأنشطة الواقعية" items={ISLANDS} onBook={() => navigateTo('BOOKING')} navigateTo={navigateTo} />}
        {view === 'MANILA' && <AttractionListView title="أجمل أحياء مانيلا" subtitle="استكشف التطور في BGC، فخامة ماكاتي، وحيوية مانيلا باي" items={MANILA_DISTRICTS} onBook={() => navigateTo('BOOKING')} navigateTo={navigateTo} />}
        {view === 'ACTIVITIES' && <AttractionListView title="الأنشطة والفعاليات" subtitle="مغامرات لا تُنسى من الغوص إلى تسلق الجبال والأنشطة المائية" items={ACTIVITIES} onBook={() => navigateTo('BOOKING')} navigateTo={navigateTo} />}
        {view === 'SHOPPING' && <AttractionListView title="دليل التسوق في الفلبين" subtitle="أكبر المولات العالمية والأسواق الشعبية التي تلبي كل الأذواق" items={SHOPPING} onBook={() => navigateTo('BOOKING')} navigateTo={navigateTo} />}
        {view === 'RESTAURANTS' && <AttractionListView title="المطاعم العربية وحلال" subtitle="لا تقلق بشأن الطعام، إليك قائمة بأفضل المطاعم العربية الموثوقة" items={RESTAURANTS} onBook={() => navigateTo('BOOKING')} navigateTo={navigateTo} />}
        {view === 'TRAVEL_INFO' && <TravelInfoView navigateTo={navigateTo} />}
        {view === 'BOOKING' && <BookingView navigateTo={navigateTo} />}
        {view === 'ABOUT_US' && <AboutUsView />}
        {view === 'PRIVACY_POLICY' && <PrivacyPolicyView />}
        {view === 'CURRENCY_CALC' && <CurrencyCalcView />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 text-right">
          <div className="space-y-4">
            <PHLogo />
            <p className="text-gray-400 text-sm font-medium leading-relaxed">دليلك الشامل والواقعي لكل ما يخص الفلبين. نحن هنا لجعل رحلتك تجربة لا تُنسى.</p>
          </div>
          <div>
            <h4 className="text-blue-900 font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-4 text-gray-500 text-sm font-bold">
              <li onClick={() => navigateTo('HOME')} className="cursor-pointer hover:text-red-600 transition">القائمة الرئيسية</li>
              <li onClick={() => navigateTo('CURRENCY_CALC')} className="cursor-pointer hover:text-red-600 transition font-black text-blue-900">حاسبة العملة الفلبينية</li>
              <li onClick={() => navigateTo('ISLANDS')} className="cursor-pointer hover:text-red-600 transition">الجزر</li>
              <li onClick={() => navigateTo('MANILA')} className="cursor-pointer hover:text-red-600 transition">مانيلا</li>
              <li onClick={() => navigateTo('ABOUT_US')} className="cursor-pointer hover:text-red-600 transition">من نحن</li>
              <li onClick={() => navigateTo('PRIVACY_POLICY')} className="cursor-pointer hover:text-red-600 transition">سياسة الخصوصية</li>
            </ul>
          </div>
          <div>
            <h4 className="text-blue-900 font-bold mb-6">تواصل معنا</h4>
            <ul className="space-y-4 text-gray-500 text-sm font-medium">
              <li className="flex items-center gap-3 justify-end">info@mabuhay.travel <span className="text-xl">📧</span></li>
              <li className="flex items-center gap-3 justify-end text-green-600 font-bold">+63 900 000 0000 <span className="text-xl">📱</span></li>
              <li className="flex items-center gap-3 justify-end">مانيلا، الفلبين <span className="text-xl">📍</span></li>
            </ul>
          </div>
          <div className="bg-blue-50 p-8 rounded-[2rem]">
            <h4 className="text-blue-900 font-bold mb-4">اشترك في عروضنا</h4>
            <p className="text-[10px] text-blue-400 mb-6 font-bold uppercase tracking-widest">تصلك أحدث العروض والبرامج السياحية</p>
            <div className="flex gap-2">
              <input className="bg-white border-none p-3 rounded-xl text-xs w-full text-right outline-none" placeholder="ايميلك هنا" />
              <button className="bg-blue-900 text-white px-6 rounded-xl font-bold text-xs shadow-lg">اشتراك</button>
            </div>
          </div>
        </div>
      </footer>

      <AIChatbot lang={lang} navigateTo={navigateTo} />
    </div>
  );
}

const HomeView: React.FC<{ navigateTo: (v: ViewState) => void }> = ({ navigateTo }) => (
  <div className="animate-in fade-in duration-1000">
    {/* Dynamic Hero Slider */}
    <HeroSlider navigateTo={navigateTo} />

    {/* Quick Categories */}
    <section className="py-24 container mx-auto px-4">
      <SectionHeader 
        title="استكشف الفلبين بلمسة واحدة" 
        subtitle="اختر الفئة التي تهمك وابدأ رحلتك التفاعلية معنا" 
      />
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
        {[
          { title: 'الجزر والبحيرات', icon: '🏝️', action: () => navigateTo('ISLANDS') },
          { title: 'العاصمة مانيلا', icon: '🏙️', action: () => navigateTo('MANILA') },
          { title: 'أنشطة مغامرة', icon: '🪂', action: () => navigateTo('ACTIVITIES') },
          { title: 'تسوق ومولات', icon: '🛍️', action: () => navigateTo('SHOPPING') },
          { title: 'مطاعم عربية', icon: '🍲', action: () => navigateTo('RESTAURANTS') }
        ].map((cat, i) => (
          <div key={i} onClick={cat.action} className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 text-center space-y-4 cursor-pointer hover:shadow-2xl hover:-translate-y-2 transition-all">
            <span className="text-5xl block">{cat.icon}</span>
            <h3 className="text-lg font-bold text-blue-900">{cat.title}</h3>
          </div>
        ))}
      </div>
    </section>

    {/* Featured Experience */}
    <section className="py-20 bg-blue-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-red-600 rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
      <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2 text-right">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8">هل أنت مستعد لمغامرة العمر؟</h2>
          <p className="text-blue-100/70 text-lg mb-12 font-medium leading-loose">
            لا تكتفي بمجرد المشاهدة، احجز استشارتك المجانية الآن وسيقوم خبراؤنا بتصميم مسار رحلة مخصص لك يشمل أفضل الفنادق والجولات السياحية في مانيلا وسيبو وبوراكاي.
          </p>
          <div className="flex gap-4 justify-end">
            <button 
              onClick={() => navigateTo('BOOKING')}
              className="bg-white text-blue-900 px-12 py-5 rounded-[2rem] text-xl font-black shadow-2xl hover:bg-red-600 hover:text-white transition-all"
            >
              تحدث مع مستشارنا
            </button>
            <button 
              onClick={() => navigateTo('CURRENCY_CALC')}
              className="bg-red-600 text-white px-8 py-5 rounded-[2rem] text-xl font-black shadow-2xl hover:bg-white hover:text-blue-900 transition-all"
            >
              حاسبة العملة ₿
            </button>
          </div>
        </div>
        <div className="md:w-1/2 grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=600" className="rounded-3xl shadow-2xl" alt="PH1" />
          <img src="https://images.unsplash.com/photo-1555620146-512038753177?q=80&w=600" className="rounded-3xl shadow-2xl mt-8" alt="PH2" />
        </div>
      </div>
    </section>
  </div>
);

const AttractionListView: React.FC<{ title: string; subtitle: string; items: Attraction[]; onBook: () => void; navigateTo: (v: ViewState) => void }> = ({ title, subtitle, items, onBook, navigateTo }) => (
  <div className="py-20 animate-in fade-in duration-700">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
        <div className="text-right flex-1">
          <h2 className="text-4xl font-black text-blue-900 mb-2">{title}</h2>
          <p className="text-gray-500 font-medium text-lg">{subtitle}</p>
        </div>
        <button 
          onClick={() => navigateTo('HOME')}
          className="bg-white text-blue-900 border border-gray-200 px-8 py-4 rounded-2xl font-bold text-sm hover:bg-blue-50 transition shadow shadow-sm"
        >
          القائمة الرئيسية
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {items.map((item) => (
          <Card key={item.id} item={item} onBook={onBook} />
        ))}
      </div>
    </div>
  </div>
);

const TravelInfoView: React.FC<{ navigateTo: (v: ViewState) => void }> = ({ navigateTo }) => (
  <div className="py-20 container mx-auto px-4 text-right">
    <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
      <div className="text-right flex-1">
        <h2 className="text-3xl font-black text-blue-900 mb-2">دليل السفر الشامل</h2>
        <p className="text-gray-500 font-medium">كل ما تحتاجه لرحلة منظمة وآمنة</p>
      </div>
      <div className="flex gap-4">
        <button 
          onClick={() => navigateTo('CURRENCY_CALC')}
          className="bg-red-600 text-white px-6 py-3 rounded-2xl font-bold text-sm hover:scale-105 transition shadow-lg"
        >
          حاسبة العملة الفلبينية
        </button>
        <button 
          onClick={() => navigateTo('HOME')}
          className="bg-blue-50 text-blue-900 px-6 py-3 rounded-2xl font-bold text-sm hover:bg-blue-100 transition shadow-sm"
        >
          القائمة الرئيسية
        </button>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
        <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center justify-end gap-3">الفيزا والدخول <span className="text-2xl">🛂</span></h3>
        <p className="text-gray-600 font-medium leading-loose">{TRAVEL_GUIDE.visa.AR}</p>
      </div>
      <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
        <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center justify-end gap-3">العملة والأسعار <span className="text-2xl">💰</span></h3>
        <p className="text-gray-600 font-medium leading-loose">{TRAVEL_GUIDE.currency.AR}</p>
      </div>
      <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
        <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center justify-end gap-3">أفضل وقت للزيارة <span className="text-2xl">☀️</span></h3>
        <p className="text-gray-600 font-medium leading-loose">{TRAVEL_GUIDE.weather.AR}</p>
      </div>
    </div>
  </div>
);

const BookingView: React.FC<{ navigateTo: (v: ViewState) => void }> = ({ navigateTo }) => {
  const [submitted, setSubmitted] = useState(false);
  
  if (submitted) {
    return (
      <div className="py-32 container mx-auto px-4 text-center animate-in zoom-in duration-500">
        <div className="bg-white p-12 rounded-[4rem] shadow-2xl max-w-2xl mx-auto border border-blue-50">
          <div className="w-24 h-24 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <h2 className="text-3xl font-black text-blue-900 mb-4">شكراً لك! مابوهاي!</h2>
          <p className="text-gray-500 text-lg mb-8 font-medium">تم استلام طلبك بنجاح. سنقوم بمراجعة برنامجك السياحي والتواصل معك عبر الواتساب فوراً.</p>
          <button onClick={() => navigateTo('HOME')} className="bg-blue-900 text-white px-10 py-4 rounded-2xl font-bold shadow-xl">العودة للرئيسية</button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 container mx-auto px-4">
      <div className="flex justify-between items-center mb-10">
         <h2 className="text-2xl font-black text-blue-900">صمم برنامجك المخصص</h2>
         <button onClick={() => navigateTo('HOME')} className="text-blue-900 font-bold text-sm bg-white px-5 py-2 rounded-xl shadow-sm border">القائمة الرئيسية</button>
      </div>
      <div className="max-w-5xl mx-auto bg-white rounded-[4rem] shadow-2xl border border-gray-50 overflow-hidden flex flex-col md:flex-row">
        <div className="md:w-2/5 bg-blue-900 p-12 text-white flex flex-col justify-center text-right">
          <h2 className="text-3xl font-black mb-6">استشارة مجانية</h2>
          <p className="text-blue-100/70 mb-12 font-medium leading-relaxed">فريقنا يسكن الفلبين ويعرف أدق تفاصيلها. اترك لنا التخطيط لتستمتع أنت بالرحلة.</p>
          <ul className="space-y-6">
            <li className="flex items-center gap-4 justify-end">تخطيط مسار جزر مخصص <ICONS.Check /></li>
            <li className="flex items-center gap-4 justify-end">حجز فنادق بأسعار حصرية <ICONS.Check /></li>
            <li className="flex items-center gap-4 justify-end">استقبال وتوديع خاص <ICONS.Check /></li>
          </ul>
        </div>
        <form 
          className="md:w-3/5 p-8 md:p-12 space-y-6 text-right"
          onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">الاسم الكامل</label>
              <input required className="w-full bg-gray-50 border-none p-4 rounded-2xl text-sm outline-none focus:ring-2 ring-blue-100 transition" placeholder="مثال: أحمد الحربي" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">رقم الواتساب</label>
              <input required className="w-full bg-gray-50 border-none p-4 rounded-2xl text-sm outline-none focus:ring-2 ring-blue-100 transition" placeholder="+966 ..." />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">تاريخ السفر</label>
              <input type="date" required className="w-full bg-gray-50 border-none p-4 rounded-2xl text-sm outline-none focus:ring-2 ring-blue-100 transition" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">عدد المسافرين</label>
              <input type="number" min="1" required className="w-full bg-gray-50 border-none p-4 rounded-2xl text-sm outline-none focus:ring-2 ring-blue-100 transition" placeholder="4" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">الأماكن التي تود إضافتها للبرنامج</label>
            <textarea rows={4} className="w-full bg-gray-50 border-none p-4 rounded-2xl text-sm outline-none focus:ring-2 ring-blue-100 transition resize-none" placeholder="مثال: بوراكاي، إل نيدو، مول أوف آسيا..."></textarea>
          </div>
          <button type="submit" className="w-full bg-red-600 text-white py-5 rounded-3xl font-black text-lg shadow-xl shadow-red-100 hover:scale-105 active:scale-95 transition">إرسال طلب الحجز</button>
        </form>
      </div>
    </div>
  );
};

const AIChatbot: React.FC<{ lang: Language; navigateTo: (v: ViewState) => void }> = ({ lang, navigateTo }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'bot', text: 'مابوهاي! أنا خبير الفلبين، اسألني عن أي جزيرة أو مطعم أو مول وسأعطيك تفاصيل واقعية.' }]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);
    const botReply = await getChatbotResponse(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: botReply }]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-8 left-8 z-[200]">
      {isOpen && (
        <div className="absolute bottom-20 left-0 w-80 lg:w-96 h-[32rem] bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
          <div className="bg-blue-900 p-6 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_#4ade80]"></div>
              <span className="font-bold text-sm">Mabuhay Smart Guide</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-2xl">&times;</button>
          </div>
          <div className="flex-grow p-6 overflow-y-auto space-y-4 bg-[#F8FAFF]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-xs font-medium leading-relaxed shadow-sm ${
                  m.role === 'user' ? 'bg-red-600 text-white rounded-br-none text-right' : 'bg-white text-gray-800 rounded-bl-none border border-blue-50 text-right'
                }`}>{m.text}</div>
              </div>
            ))}
            {isTyping && <div className="text-[10px] text-gray-400 italic text-right font-bold">جاري الكتابة...</div>}
          </div>
          <div className="p-4 border-t bg-white flex items-center gap-2">
            <input 
              type="text" 
              value={input} 
              onChange={e => setInput(e.target.value)} 
              onKeyPress={e => e.key === 'Enter' && handleSend()} 
              className="flex-grow p-4 bg-gray-50 rounded-2xl text-xs outline-none text-right focus:ring-2 ring-blue-50 transition" 
              placeholder="اسألني عن أي مكان..." 
            />
            <button onClick={handleSend} className="bg-blue-900 text-white p-4 rounded-2xl shadow-lg active:scale-95 transition">
              <ICONS.Chat />
            </button>
          </div>
        </div>
      )}
      <div className="flex flex-col gap-3">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="bg-blue-900 text-white w-16 h-16 rounded-3xl shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all border-4 border-white"
        >
          {isOpen ? <span className="text-2xl font-black">&times;</span> : <ICONS.Chat />}
        </button>
        
        {!isOpen && (
          <button 
            onClick={() => navigateTo('HOME')}
            className="bg-white text-blue-900 w-16 h-16 rounded-3xl shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all border border-gray-100 lg:hidden"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          </button>
        )}
      </div>
      
      {!isOpen && (
        <a 
          href="https://wa.me/63000000000" 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 md:right-auto md:left-28 bg-green-500 text-white px-6 py-4 rounded-3xl shadow-2xl flex items-center gap-2 font-bold text-sm hover:scale-105 active:scale-95 transition-all z-[190]"
        >
          <span>تواصل واتساب</span>
        </a>
      )}
    </div>
  );
};
