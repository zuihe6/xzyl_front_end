/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  MapPin, 
  Calendar, 
  User, 
  Phone, 
  Car, 
  Hotel, 
  ShieldCheck, 
  ChevronRight, 
  Star,
  Clock,
  Info
} from 'lucide-react';
import { cn } from './lib/utils';
import { DESTINATIONS, ITINERARIES, Itinerary } from './constants';

type Page = 'home' | 'itineraries' | 'services' | 'me';

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home');
  const [selectedItinerary, setSelectedItinerary] = useState<Itinerary | null>(null);

  // Simulate loading
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full mb-4"
        />
        <p className="text-gray-500 font-medium tracking-widest text-sm">西藏野狼旅行社</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans text-gray-900">
      {/* Header */}
      <header className="bg-white px-4 py-3 sticky top-0 z-40 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold italic">
            W
          </div>
          <h1 className="text-lg font-bold tracking-tight">西藏野狼旅行社</h1>
        </div>
        <button className="p-2 text-gray-500">
          <Phone size={20} />
        </button>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {selectedItinerary ? (
            <ItineraryDetail 
              itinerary={selectedItinerary} 
              onBack={() => setSelectedItinerary(null)} 
            />
          ) : (
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activePage === 'home' && <HomePage onSelectItinerary={setSelectedItinerary} />}
              {activePage === 'itineraries' && <ItinerariesPage onSelectItinerary={setSelectedItinerary} />}
              {activePage === 'services' && <ServicesPage />}
              {activePage === 'me' && <MePage />}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      {!selectedItinerary && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-2 flex justify-between items-center z-40 max-w-md mx-auto shadow-lg">
          <NavButton 
            active={activePage === 'home'} 
            icon={<Home size={22} />} 
            label="首页" 
            onClick={() => setActivePage('home')} 
          />
          <NavButton 
            active={activePage === 'itineraries'} 
            icon={<Calendar size={22} />} 
            label="行程" 
            onClick={() => setActivePage('itineraries')} 
          />
          <NavButton 
            active={activePage === 'services'} 
            icon={<Car size={22} />} 
            label="服务" 
            onClick={() => setActivePage('services')} 
          />
          <NavButton 
            active={activePage === 'me'} 
            icon={<User size={22} />} 
            label="我的" 
            onClick={() => setActivePage('me')} 
          />
        </nav>
      )}
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: { active: boolean, icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 transition-colors",
        active ? "text-emerald-600" : "text-gray-400"
      )}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

function HomePage({ onSelectItinerary }: { onSelectItinerary: (i: Itinerary) => void }) {
  return (
    <div className="space-y-6 pb-6">
      {/* Banner */}
      <section className="relative h-56 overflow-hidden">
        <img 
          src="https://picsum.photos/seed/tibet-hero/1000/600" 
          alt="Tibet" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-6">
          <p className="text-white/80 text-xs font-medium tracking-widest uppercase mb-1">世界屋脊 神奇西藏</p>
          <h2 className="text-3xl font-bold text-white leading-tight">走进西藏<br/>开启灵魂之旅</h2>
        </div>
      </section>

      {/* Quick Services */}
      <section className="px-4 grid grid-cols-4 gap-4">
        <QuickService icon={<Car className="text-blue-500" />} label="租车包车" />
        <QuickService icon={<Hotel className="text-orange-500" />} label="代订酒店" />
        <QuickService icon={<User className="text-emerald-500" />} label="预约导游" />
        <QuickService icon={<Star className="text-yellow-500" />} label="定制游" />
      </section>

      {/* Tips */}
      <section className="px-4">
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex gap-3 items-start">
          <Info className="text-emerald-600 shrink-0 mt-0.5" size={18} />
          <div>
            <h3 className="text-sm font-bold text-emerald-900 mb-1">温馨提示</h3>
            <p className="text-xs text-emerald-800 leading-relaxed">
              西藏海拔较高，第一天抵达建议不要洗头洗澡，不要喝酒，行动缓慢一点。请带够防晒和保暖衣物。
            </p>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="space-y-3">
        <div className="px-4 flex justify-between items-end">
          <h3 className="text-lg font-bold">热门目的地</h3>
          <button className="text-xs text-gray-500 flex items-center">查看全部 <ChevronRight size={14} /></button>
        </div>
        <div className="flex gap-4 overflow-x-auto px-4 pb-2 no-scrollbar">
          {DESTINATIONS.map(dest => (
            <div key={dest.id} className="shrink-0 w-40 space-y-2">
              <div className="h-48 rounded-2xl overflow-hidden relative">
                <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white font-bold">{dest.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Itineraries */}
      <section className="px-4 space-y-3">
        <div className="flex justify-between items-end">
          <h3 className="text-lg font-bold">精选行程</h3>
        </div>
        <div className="space-y-4">
          {ITINERARIES.map(itinerary => (
            <div 
              key={itinerary.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
              onClick={() => onSelectItinerary(itinerary)}
            >
              <div className="h-44 relative">
                <img src={itinerary.image} alt={itinerary.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-bold text-emerald-700">
                  {itinerary.days}天行程
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-base mb-2">{itinerary.title}</h4>
                <div className="flex flex-wrap gap-2 mb-3">
                  {itinerary.tags.map(tag => (
                    <span key={tag} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-xs font-bold text-red-500">¥</span>
                    <span className="text-lg font-bold text-red-500">{itinerary.price}</span>
                    <span className="text-[10px] text-gray-400 ml-1">起/全程</span>
                  </div>
                  <button className="bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-xl">立即咨询</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function QuickService({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-gray-50 flex items-center justify-center">
        {icon}
      </div>
      <span className="text-xs font-medium text-gray-600">{label}</span>
    </div>
  );
}

function ItinerariesPage({ onSelectItinerary }: { onSelectItinerary: (i: Itinerary) => void }) {
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold mb-4">全部行程</h2>
      {ITINERARIES.map(itinerary => (
        <div 
          key={itinerary.id} 
          className="flex gap-3 bg-white p-3 rounded-2xl border border-gray-100 shadow-sm"
          onClick={() => onSelectItinerary(itinerary)}
        >
          <img src={itinerary.image} className="w-24 h-24 rounded-xl object-cover shrink-0" referrerPolicy="no-referrer" />
          <div className="flex flex-col justify-between py-0.5">
            <div>
              <h4 className="font-bold text-sm line-clamp-2">{itinerary.title}</h4>
              <p className="text-[10px] text-gray-400 mt-1">{itinerary.days}天 | 深度体验</p>
            </div>
            <div className="flex items-baseline gap-0.5">
              <span className="text-[10px] font-bold text-red-500">¥</span>
              <span className="text-base font-bold text-red-500">{itinerary.price}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ServicesPage() {
  return (
    <div className="p-4 space-y-6">
      <h2 className="text-xl font-bold">我们的优势</h2>
      <div className="grid grid-cols-2 gap-4">
        <ServiceCard icon={<ShieldCheck className="text-blue-500" />} title="有氧无忧" desc="全程配备医用氧气瓶" />
        <ServiceCard icon={<Star className="text-yellow-500" />} title="经典行程" desc="多年带团经验优化" />
        <ServiceCard icon={<Hotel className="text-orange-500" />} title="精选酒店" desc="合作高品质亚朵等酒店" />
        <ServiceCard icon={<ShieldCheck className="text-emerald-500" />} title="品质保障" desc="正规旅行社，合同保障" />
      </div>

      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-4">
        <h3 className="font-bold">服务明细</h3>
        <div className="space-y-3">
          <DetailItem label="车型" value="9座豪华旅游商务车 (2000元/天)" />
          <DetailItem label="导游" value="布达拉宫专业导游 (600元/天)" />
          <DetailItem label="保险" value="含座位险保额80万元/人" />
          <DetailItem label="赠送" value="矿泉水、饮料、小零食" />
        </div>
      </div>
    </div>
  );
}

function ServiceCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2">
      <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
        {icon}
      </div>
      <h4 className="font-bold text-sm">{title}</h4>
      <p className="text-[10px] text-gray-400 leading-relaxed">{desc}</p>
    </div>
  );
}

function DetailItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between text-xs">
      <span className="text-gray-400">{label}</span>
      <span className="font-medium text-gray-700">{value}</span>
    </div>
  );
}

function MePage() {
  return (
    <div className="space-y-6">
      <div className="bg-white px-6 py-8 flex flex-col items-center border-b border-gray-100">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4">
          <User size={40} />
        </div>
        <h3 className="text-lg font-bold">西藏旅游顾问</h3>
        <p className="text-xs text-gray-400 mt-1">为您提供专业的西藏旅游咨询</p>
      </div>

      <div className="px-4 space-y-3">
        <MeMenuItem icon={<Phone size={18} />} label="联系我们" value="13638920920" />
        <MeMenuItem icon={<MapPin size={18} />} label="公司地址" value="日喀则扎德西路藏域花园" />
        <MeMenuItem icon={<ShieldCheck size={18} />} label="资质证明" />
        <MeMenuItem icon={<Star size={18} />} label="我的收藏" />
      </div>

      <div className="px-4 pt-4">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 flex flex-col items-center">
          <div className="w-32 h-32 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-400">
            <Info size={40} />
          </div>
          <p className="text-xs font-medium text-gray-500">扫码添加微信咨询</p>
        </div>
      </div>
    </div>
  );
}

function MeMenuItem({ icon, label, value }: { icon: React.ReactNode, label: string, value?: string }) {
  return (
    <div className="bg-white p-4 rounded-2xl flex items-center justify-between border border-gray-100 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="text-gray-400">{icon}</div>
        <span className="text-sm font-medium">{label}</span>
      </div>
      <div className="flex items-center gap-1">
        {value && <span className="text-xs text-gray-400">{value}</span>}
        <ChevronRight size={16} className="text-gray-300" />
      </div>
    </div>
  );
}

function ItineraryDetail({ itinerary, onBack }: { itinerary: Itinerary, onBack: () => void }) {
  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 bg-gray-50 z-50 overflow-y-auto pb-24 max-w-md mx-auto"
    >
      {/* Top Bar */}
      <div className="sticky top-0 bg-white/80 backdrop-blur-md px-4 py-3 flex items-center gap-4 z-10 border-b border-gray-100">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronRight size={24} className="rotate-180" />
        </button>
        <h3 className="font-bold truncate text-sm">行程详情</h3>
      </div>

      {/* Hero */}
      <div className="h-64 relative">
        <img src={itinerary.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
          <h2 className="text-xl font-bold text-white mb-2">{itinerary.title}</h2>
          <div className="flex gap-2">
            {itinerary.tags.map(tag => (
              <span key={tag} className="text-[10px] bg-white/20 backdrop-blur text-white px-2 py-0.5 rounded-full border border-white/30">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white p-4 flex justify-around border-b border-gray-100">
        <div className="flex flex-col items-center">
          <span className="text-[10px] text-gray-400 uppercase tracking-wider">天数</span>
          <span className="font-bold text-lg">{itinerary.days}天</span>
        </div>
        <div className="w-px h-8 bg-gray-100 self-center" />
        <div className="flex flex-col items-center">
          <span className="text-[10px] text-gray-400 uppercase tracking-wider">目的地</span>
          <span className="font-bold text-lg">3个</span>
        </div>
        <div className="w-px h-8 bg-gray-100 self-center" />
        <div className="flex flex-col items-center">
          <span className="text-[10px] text-gray-400 uppercase tracking-wider">价格</span>
          <span className="font-bold text-lg text-red-500">¥{itinerary.price}</span>
        </div>
      </div>

      {/* Plan */}
      <div className="p-6 space-y-8">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Clock size={20} className="text-emerald-600" />
          每日行程安排
        </h3>
        <div className="space-y-12 relative">
          {/* Vertical Line */}
          <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-emerald-100" />
          
          {itinerary.plan.map((day, idx) => (
            <div key={idx} className="relative pl-10">
              {/* Dot */}
              <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 bg-emerald-600 rounded-full border-4 border-white shadow-sm z-10" />
              
              <div className="space-y-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-emerald-600 font-bold text-sm">Day {day.day}</span>
                  <h4 className="font-bold text-base">{day.title}</h4>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{day.content}</p>
                {day.image && (
                  <img src={day.image} className="w-full h-40 object-cover rounded-2xl shadow-sm" referrerPolicy="no-referrer" />
                )}
                {day.accommodation && (
                  <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-xl">
                    <Hotel size={14} className="text-gray-400" />
                    <span className="text-xs text-gray-500">住宿：{day.accommodation}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 flex gap-4 z-50 max-w-md mx-auto">
        <button className="flex-1 bg-gray-100 text-gray-700 font-bold py-3 rounded-2xl text-sm flex items-center justify-center gap-2">
          <Phone size={18} />
          电话咨询
        </button>
        <button className="flex-[2] bg-emerald-600 text-white font-bold py-3 rounded-2xl text-sm shadow-lg shadow-emerald-600/20">
          立即定制行程
        </button>
      </div>
    </motion.div>
  );
}
