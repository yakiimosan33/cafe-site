/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Instagram, Facebook, MapPin, Send, Menu as MenuIcon, X } from "lucide-react";
import { useState, useEffect } from "react";

const MENU_ITEMS = {
  drinks: [
    { name: "自家焙煎ブレンド", price: "¥550", desc: "コクと酸味のバランスが取れた、当店の定番ブレンドです。" },
    { name: "カフェ・ラテ", price: "¥600", desc: "濃厚なエスプレッソと、きめ細やかなスチームドミルク。" },
    { name: "季節の和紅茶", price: "¥650", desc: "渋みが少なく、ほのかな甘みを感じる国産の紅茶です。" },
  ],
  food: [
    { name: "自家製厚切りトースト", price: "¥450", desc: "外はカリッと、中はモチモチ。発酵バターを添えて。" },
    { name: "抹茶のガトーショコラ", price: "¥700", desc: "宇治抹茶を贅沢に使用した、しっとり濃厚な味わい。" },
    { name: "季節のキッシュプレート", price: "¥1,200", desc: "旬の野菜をたっぷり使った、食べ応えのある一皿。" },
  ]
};

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80", // Coffee
  "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=600&q=80", // Cake
  "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&w=600&q=80", // Latte Art
  "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80", // Toast
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-[#5D4037]/20">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-[0.2em] text-[#3E2723]">木漏れ日カフェ</div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-12 text-sm font-medium tracking-widest">
            <a href="#home" className="hover:text-[#5D4037] transition-colors">ホーム</a>
            <a href="#menu" className="hover:text-[#5D4037] transition-colors">メニュー</a>
            <a href="#access" className="hover:text-[#5D4037] transition-colors">アクセス</a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-8 flex flex-col items-center space-y-6 md:hidden"
          >
            <a href="#home" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">ホーム</a>
            <a href="#menu" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">メニュー</a>
            <a href="#access" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">アクセス</a>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1920&q=80" 
            alt="Cafe Interior" 
            className="w-full h-full object-cover brightness-[0.85]"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-7xl font-bold mb-8 tracking-[0.15em] leading-tight drop-shadow-lg"
          >
            日常を忘れる、<br className="md:hidden" />穏やかな時間。
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl mb-12 font-light tracking-[0.1em] leading-relaxed drop-shadow-md"
          >
            厳選された豆で淹れる一杯と、季節を感じる手作りスイーツ。<br className="hidden md:block" />
            木のぬくもりに包まれた空間で、心ゆくまでおくつろぎください。
          </motion.p>
          <motion.a 
            href="#menu"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="inline-block bg-[#5D4037] text-white px-12 py-4 rounded-full text-sm font-bold tracking-[0.2em] hover:bg-[#3E2723] transition-all duration-300 shadow-xl"
          >
            MENUを見る
          </motion.a>
        </div>

        {/* Wavy Border */}
        <div className="absolute bottom-0 left-0 w-full leading-[0] z-10">
          <svg className="relative block w-full h-[60px] md:h-[100px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C58.41,75.27,123.39,63.74,186.3,56.44Z" fill="#FDFBF7"></path>
          </svg>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold tracking-[0.3em] mb-6">お品書き</h2>
          <div className="w-16 h-[2px] bg-[#5D4037] mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-x-20 gap-y-16 mb-24">
          {/* Coffee & Tea */}
          <div>
            <h3 className="text-xl font-bold mb-10 flex items-center tracking-widest">
              <span className="w-10 h-[1px] bg-[#5D4037] mr-4"></span>
              Coffee & Tea
            </h3>
            <div className="space-y-10">
              {MENU_ITEMS.drinks.map((item, i) => (
                <div key={i} className="group">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="font-bold text-lg group-hover:text-[#5D4037] transition-colors">{item.name}</span>
                    <span className="text-sm font-medium">{item.price}</span>
                  </div>
                  <p className="text-sm text-stone-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Food & Dessert */}
          <div>
            <h3 className="text-xl font-bold mb-10 flex items-center tracking-widest">
              <span className="w-10 h-[1px] bg-[#5D4037] mr-4"></span>
              Food & Dessert
            </h3>
            <div className="space-y-10">
              {MENU_ITEMS.food.map((item, i) => (
                <div key={i} className="group">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="font-bold text-lg group-hover:text-[#5D4037] transition-colors">{item.name}</span>
                    <span className="text-sm font-medium">{item.price}</span>
                  </div>
                  <p className="text-sm text-stone-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {GALLERY_IMAGES.map((src, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="aspect-square overflow-hidden rounded-2xl shadow-md"
            >
              <img src={src} alt={`Gallery ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Access Section */}
      <section id="access" className="bg-[#D7CCC8]/20 py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20">
          {/* Info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[0.3em] mb-12">アクセス</h2>
            <div className="space-y-10">
              <div>
                <p className="font-bold text-sm tracking-widest mb-3 text-[#5D4037]">住所</p>
                <p className="text-stone-600 leading-relaxed">
                  〒123-4567<br />
                  東京都〇〇区△△町 1-2-3 木漏れ日ビル1F
                </p>
              </div>
              <div>
                <p className="font-bold text-sm tracking-widest mb-3 text-[#5D4037]">営業時間</p>
                <p className="text-stone-600 leading-relaxed">
                  10:00 - 19:00 (L.O. 18:30)<br />
                  定休日：月曜日・火曜日
                </p>
              </div>
              <div>
                <p className="font-bold text-sm tracking-widest mb-3 text-[#5D4037]">電話番号</p>
                <p className="text-stone-600">03-1234-5678</p>
              </div>
              
              {/* Map Placeholder */}
              <div className="aspect-video bg-stone-200 rounded-3xl flex flex-col items-center justify-center text-stone-400 border border-stone-300/50">
                <MapPin size={48} strokeWidth={1} className="mb-4" />
                <span className="text-sm font-medium tracking-widest">Google Map Placeholder</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-stone-100">
            <h3 className="text-2xl font-bold mb-10 text-center tracking-widest">お問い合わせ</h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest text-stone-400 uppercase">お名前</label>
                <input 
                  type="text" 
                  placeholder="田中 太郎"
                  className="w-full bg-stone-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#5D4037]/20 transition-all outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest text-stone-400 uppercase">メールアドレス</label>
                <input 
                  type="email" 
                  placeholder="example@mail.com"
                  className="w-full bg-stone-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#5D4037]/20 transition-all outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest text-stone-400 uppercase">ご用件</label>
                <textarea 
                  rows={4}
                  placeholder="ご質問やご予約など"
                  className="w-full bg-stone-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#5D4037]/20 transition-all outline-none resize-none"
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-[#5D4037] text-white py-5 rounded-2xl font-bold tracking-[0.2em] hover:bg-[#3E2723] transition-all duration-300 shadow-lg flex items-center justify-center space-x-3"
              >
                <span>送信する</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#3E2723] text-[#D7CCC8] py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold tracking-[0.3em] text-white mb-10">木漏れ日カフェ</div>
          
          <div className="flex justify-center space-x-8 mb-12">
            <a href="#" className="hover:text-white transition-colors p-2">
              <Instagram size={24} strokeWidth={1.5} />
            </a>
            <a href="#" className="hover:text-white transition-colors p-2">
              <Facebook size={24} strokeWidth={1.5} />
            </a>
          </div>
          
          <div className="w-full h-[1px] bg-white/10 mb-10"></div>
          
          <p className="text-xs tracking-widest opacity-60">
            &copy; {new Date().getFullYear()} Komorebi Cafe. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
