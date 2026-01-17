import { useState, useEffect } from "react";
import { Star, Eye, Flame, Sparkles, Crown, ChevronLeft, ChevronRight, Menu, X, Instagram, Twitter, MessageCircle, Youtube, Check, Zap, Shield, Clock } from "lucide-react";

// Type definitions
interface MangaData {
  id: number;
  title: string;
  cover: string;
  type: "Manhwa" | "Manhua" | "Manga";
  genres: string[];
  views: string;
  rating: number;
  chapters: number;
  isHot?: boolean;
  isNew?: boolean;
}

// Sample manga data with Portuguese titles
const mangaData: MangaData[] = [
  { id: 1, title: "Reencarnado como o terceiro filho do Grão-Duque", cover: "https://picsum.photos/seed/manga1/300/400", type: "Manhwa", genres: ["Ação", "Fantasia"], views: "1.2M", rating: 4.8, chapters: 156, isHot: true },
  { id: 2, title: "Renascido Após as Oito Imperatrizes me traírem", cover: "https://picsum.photos/seed/manga2/300/400", type: "Manhwa", genres: ["Drama", "Fantasia"], views: "980K", rating: 4.7, chapters: 89, isHot: true },
  { id: 3, title: "Antigo Corpo Sagrado", cover: "https://picsum.photos/seed/manga3/300/400", type: "Manhua", genres: ["Ação", "Artes Marciais"], views: "2.1M", rating: 4.9, chapters: 234, isHot: true },
  { id: 4, title: "Forjado Por Cem Mil Anos de Tribulações", cover: "https://picsum.photos/seed/manga4/300/400", type: "Manhua", genres: ["Aventura", "Fantasia"], views: "756K", rating: 4.6, chapters: 178 },
  { id: 5, title: "O Retorno do Mago das Sombras", cover: "https://picsum.photos/seed/manga5/300/400", type: "Manhwa", genres: ["Ação", "Magia"], views: "1.5M", rating: 4.8, chapters: 203, isNew: true },
  { id: 6, title: "Supremo Imperador Celestial", cover: "https://picsum.photos/seed/manga6/300/400", type: "Manhua", genres: ["Artes Marciais", "Fantasia"], views: "890K", rating: 4.5, chapters: 145 },
  { id: 7, title: "A Lenda do Dragão Eterno", cover: "https://picsum.photos/seed/manga7/300/400", type: "Manhua", genres: ["Aventura", "Ação"], views: "678K", rating: 4.4, chapters: 112, isNew: true },
  { id: 8, title: "O Príncipe Demoníaco", cover: "https://picsum.photos/seed/manga8/300/400", type: "Manhwa", genres: ["Romance", "Fantasia"], views: "1.8M", rating: 4.9, chapters: 267 },
  { id: 9, title: "Ascensão do Deus da Guerra", cover: "https://picsum.photos/seed/manga9/300/400", type: "Manhwa", genres: ["Ação", "Artes Marciais"], views: "2.3M", rating: 4.7, chapters: 189, isHot: true },
  { id: 10, title: "Reino dos Imortais", cover: "https://picsum.photos/seed/manga10/300/400", type: "Manhua", genres: ["Fantasia", "Aventura"], views: "445K", rating: 4.3, chapters: 78, isNew: true },
  { id: 11, title: "A Espada do Destino", cover: "https://picsum.photos/seed/manga11/300/400", type: "Manga", genres: ["Ação", "Drama"], views: "567K", rating: 4.6, chapters: 134 },
  { id: 12, title: "O Cavaleiro das Trevas Eternas", cover: "https://picsum.photos/seed/manga12/300/400", type: "Manhwa", genres: ["Fantasia", "Ação"], views: "923K", rating: 4.5, chapters: 156 },
  { id: 13, title: "Cultivador Supremo Reencarnado", cover: "https://picsum.photos/seed/manga13/300/400", type: "Manhua", genres: ["Artes Marciais", "Fantasia"], views: "1.1M", rating: 4.8, chapters: 198 },
  { id: 14, title: "O Mestre dos Mil Venenos", cover: "https://picsum.photos/seed/manga14/300/400", type: "Manhua", genres: ["Ação", "Mistério"], views: "334K", rating: 4.2, chapters: 67, isNew: true },
  { id: 15, title: "Herói Renascido no Mundo Moderno", cover: "https://picsum.photos/seed/manga15/300/400", type: "Manhwa", genres: ["Ação", "Comédia"], views: "789K", rating: 4.4, chapters: 123 },
];

const featuredManga = mangaData.filter(m => m.isHot).slice(0, 5);
const recentUpdates = mangaData.slice(0, 6);
const mostRead = mangaData.sort((a, b) => parseFloat(b.views) - parseFloat(a.views)).slice(0, 5);
const bestRated = mangaData.sort((a, b) => b.rating - a.rating).slice(0, 6);
const newTitles = mangaData.filter(m => m.isNew);

// Components
const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        size={12}
        className={star <= Math.floor(rating) ? "fill-orange-500 text-orange-500" : "text-gray-600"}
      />
    ))}
  </div>
);

const Badge = ({ type, className = "" }: { type: "hot" | "new"; className?: string }) => (
  <span className={`absolute top-2 left-2 px-2 py-0.5 text-xs font-bold rounded ${
    type === "hot" 
      ? "bg-gradient-to-r from-orange-600 to-red-600 text-white" 
      : "bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
  } ${className}`}>
    {type === "hot" ? (
      <span className="flex items-center gap-1"><Flame size={10} /> HOT</span>
    ) : (
      <span className="flex items-center gap-1"><Sparkles size={10} /> NEW</span>
    )}
  </span>
);

const TypeBadge = ({ type }: { type: string }) => (
  <span className={`px-2 py-0.5 text-[10px] font-semibold rounded ${
    type === "Manhwa" ? "bg-blue-600/80 text-blue-100" :
    type === "Manhua" ? "bg-purple-600/80 text-purple-100" :
    "bg-rose-600/80 text-rose-100"
  }`}>
    {type}
  </span>
);

const MangaCard = ({ manga }: { manga: MangaData }) => (
  <div className="group relative bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800/50 hover:border-orange-500/50 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-orange-500/10 cursor-pointer">
    <div className="relative aspect-[3/4] overflow-hidden">
      <img 
        src={manga.cover} 
        alt={manga.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
      {manga.isHot && <Badge type="hot" />}
      {manga.isNew && !manga.isHot && <Badge type="new" />}
      <div className="absolute bottom-3 left-3 right-3">
        <div className="flex items-center gap-2 mb-2">
          <TypeBadge type={manga.type} />
          {manga.genres.slice(0, 1).map(genre => (
            <span key={genre} className="px-2 py-0.5 text-[10px] bg-gray-800/80 text-gray-300 rounded">
              {genre}
            </span>
          ))}
        </div>
        <h3 className="text-sm font-semibold text-white line-clamp-2 leading-tight mb-2">
          {manga.title}
        </h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-gray-400 text-xs">
            <Eye size={12} />
            <span>{manga.views}</span>
          </div>
          <StarRating rating={manga.rating} />
        </div>
      </div>
    </div>
  </div>
);

const RankedCard = ({ manga, rank }: { manga: MangaData; rank: number }) => (
  <div className="group flex gap-3 p-3 bg-gray-900/30 rounded-xl border border-gray-800/50 hover:border-orange-500/50 transition-all duration-300 hover:bg-gray-900/60 cursor-pointer">
    <div className="relative flex-shrink-0">
      <span className={`absolute -left-1 -top-1 w-6 h-6 flex items-center justify-center text-xs font-bold rounded-full z-10 ${
        rank === 1 ? "bg-gradient-to-br from-yellow-400 to-orange-500 text-black" :
        rank === 2 ? "bg-gradient-to-br from-gray-300 to-gray-400 text-black" :
        rank === 3 ? "bg-gradient-to-br from-orange-600 to-orange-700 text-white" :
        "bg-gray-700 text-gray-300"
      }`}>
        {rank}
      </span>
      <img 
        src={manga.cover} 
        alt={manga.title}
        className="w-16 h-20 object-cover rounded-lg"
      />
    </div>
    <div className="flex flex-col justify-center min-w-0">
      <TypeBadge type={manga.type} />
      <h4 className="text-sm font-medium text-white line-clamp-2 mt-1 leading-tight">
        {manga.title}
      </h4>
      <div className="flex items-center gap-2 mt-1">
        <StarRating rating={manga.rating} />
        <span className="text-xs text-gray-500">{manga.views}</span>
      </div>
    </div>
  </div>
);

const SectionHeader = ({ title, icon: Icon }: { title: string; icon?: any }) => (
  <div className="flex items-center gap-3 mb-6">
    {Icon && <Icon size={24} className="text-orange-500" />}
    <h2 className="text-xl md:text-2xl font-bold text-white">{title}</h2>
    <div className="flex-1 h-px bg-gradient-to-r from-orange-500/50 to-transparent" />
  </div>
);

// Hero Carousel
const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredManga.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const current = featuredManga[currentSlide];

  return (
    <div className="relative h-[400px] md:h-[500px] overflow-hidden rounded-2xl mx-4 md:mx-0">
      {featuredManga.map((manga, index) => (
        <div
          key={manga.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={manga.cover}
            alt={manga.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>
      ))}
      
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
        <div className="max-w-xl">
          <div className="flex items-center gap-2 mb-3">
            <Badge type="hot" className="relative top-0 left-0" />
            <TypeBadge type={current.type} />
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-white mb-3 leading-tight">
            {current.title}
          </h1>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-2">
              <StarRating rating={current.rating} />
              <span className="text-orange-400 font-semibold">{current.rating}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-300">
              <Eye size={16} />
              <span>{current.views} visualizações</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-5">
            {current.genres.map(genre => (
              <span key={genre} className="px-3 py-1 bg-white/10 text-white text-sm rounded-full">
                {genre}
              </span>
            ))}
          </div>
          <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-orange-500/30">
            Ler Agora
          </button>
        </div>
      </div>

      {/* Navigation */}
      <button 
        onClick={() => setCurrentSlide((prev) => (prev - 1 + featuredManga.length) % featuredManga.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-orange-500 rounded-full flex items-center justify-center text-white transition-colors"
      >
        <ChevronLeft size={24} />
      </button>
      <button 
        onClick={() => setCurrentSlide((prev) => (prev + 1) % featuredManga.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-orange-500 rounded-full flex items-center justify-center text-white transition-colors"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 right-6 flex gap-2">
        {featuredManga.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide ? "bg-orange-500 w-6" : "bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

// Navigation
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
              <span className="text-xl font-black text-white">W</span>
            </div>
            <span className="text-xl font-bold text-white">WolfToon</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-orange-500 font-medium">Início</a>
            <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Títulos</a>
            <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Ranking</a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col gap-4">
              <a href="#" className="text-orange-500 font-medium">Início</a>
              <a href="#" className="text-gray-300">Títulos</a>
              <a href="#" className="text-gray-300">Ranking</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// VIP Section - Premium Eye-catching Design
const VIPSection = () => (
  <section className="mx-4 md:mx-0 relative overflow-hidden">
    {/* Outer glow effect */}
    <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/20 via-yellow-400/30 to-orange-500/20 rounded-3xl blur-xl animate-pulse" />
    
    {/* Main container */}
    <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-amber-950 via-[#1a1206] to-orange-950 border-2 border-amber-500/40 shadow-2xl shadow-amber-900/50">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-radial from-amber-500/20 to-transparent rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-radial from-orange-500/15 to-transparent rounded-full translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-600/5 via-transparent to-transparent" />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(rgba(251, 191, 36, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(251, 191, 36, 0.3) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>
      
      <div className="relative px-6 py-10 md:px-12 md:py-14">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          
          {/* Left side: Crown badge and heading */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-4">
            {/* Animated Crown Badge */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl blur-lg animate-pulse opacity-60" />
              <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-400 to-orange-500 flex items-center justify-center shadow-2xl shadow-amber-500/50 border-2 border-amber-300/30">
                <Crown size={40} className="text-amber-950 drop-shadow-lg md:w-12 md:h-12" strokeWidth={2.5} />
                {/* Sparkle accents */}
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full animate-ping opacity-60" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-200 rounded-full" />
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-1">
                <span className="px-3 py-1 bg-gradient-to-r from-amber-500/30 to-orange-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider rounded-full border border-amber-500/30">
                  ✦ Exclusivo ✦
                </span>
              </div>
              <h3 className="text-2xl md:text-4xl font-black bg-gradient-to-r from-amber-200 via-yellow-200 to-amber-300 bg-clip-text text-transparent drop-shadow-sm">
                Torne-se VIP
              </h3>
              <p className="text-amber-300/80 text-sm md:text-base mt-1">
                Eleve sua experiência ao próximo nível
              </p>
            </div>
          </div>
          
          {/* Center: Benefits grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
            <div className="flex items-center gap-3 bg-amber-500/10 rounded-xl px-4 py-3 border border-amber-500/20 backdrop-blur-sm hover:border-amber-400/40 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/30 to-orange-500/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Shield size={20} className="text-amber-300" />
              </div>
              <span className="text-amber-100 text-sm font-medium">Experiência sem anúncios</span>
            </div>
            
            <div className="flex items-center gap-3 bg-amber-500/10 rounded-xl px-4 py-3 border border-amber-500/20 backdrop-blur-sm hover:border-amber-400/40 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/30 to-orange-500/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Clock size={20} className="text-amber-300" />
              </div>
              <span className="text-amber-100 text-sm font-medium">Acesso antecipado a capítulos</span>
            </div>
            
            <div className="flex items-center gap-3 bg-amber-500/10 rounded-xl px-4 py-3 border border-amber-500/20 backdrop-blur-sm hover:border-amber-400/40 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/30 to-orange-500/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Zap size={20} className="text-amber-300" />
              </div>
              <span className="text-amber-100 text-sm font-medium">Downloads ilimitados</span>
            </div>
            
            <div className="flex items-center gap-3 bg-amber-500/10 rounded-xl px-4 py-3 border border-amber-500/20 backdrop-blur-sm hover:border-amber-400/40 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/30 to-orange-500/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Crown size={20} className="text-amber-300" />
              </div>
              <span className="text-amber-100 text-sm font-medium">Distintivo VIP exclusivo</span>
            </div>
          </div>
          
          {/* Right side: CTA Button */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative group">
              {/* Button glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 rounded-xl blur-md opacity-70 group-hover:opacity-100 transition-opacity animate-pulse" />
              <button className="relative px-10 py-4 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:via-yellow-300 hover:to-amber-400 text-amber-950 font-black text-lg rounded-xl transition-all duration-300 hover:scale-105 shadow-xl shadow-amber-500/40 flex items-center gap-2 border border-amber-300/50">
                <Crown size={20} strokeWidth={3} />
                Seja VIP
              </button>
            </div>
            <span className="text-amber-400/60 text-xs">Cancele quando quiser</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Footer
const Footer = () => (
  <footer className="bg-[#050505] border-t border-gray-800/50 mt-16">
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
            <span className="text-xl font-black text-white">W</span>
          </div>
          <span className="text-xl font-bold text-white">WolfToon</span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Contato</a>
          <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Termos</a>
          <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Privacidade</a>
        </div>

        {/* Social */}
        <div className="flex items-center gap-4">
          <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-orange-500 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all">
            <Instagram size={18} />
          </a>
          <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-orange-500 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all">
            <Twitter size={18} />
          </a>
          <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-orange-500 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all">
            <MessageCircle size={18} />
          </a>
          <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-orange-500 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all">
            <Youtube size={18} />
          </a>
        </div>
      </div>

      <div className="mt-8 pt-8 border-t border-gray-800/50 text-center text-gray-500 text-sm">
        © 2024 WolfToon. Todos os direitos reservados.
      </div>
    </div>
  </footer>
);

// Main Page
function Index() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navigation />
      
      <main className="max-w-7xl mx-auto py-8">
        {/* Hero Carousel */}
        <HeroCarousel />

        {/* Recent Updates */}
        <section className="mt-12 px-4 md:px-0">
          <SectionHeader title="Atualizações Recentes" icon={Sparkles} />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {recentUpdates.map(manga => (
              <MangaCard key={manga.id} manga={manga} />
            ))}
          </div>
        </section>

        {/* VIP Promotion */}
        <section className="mt-12">
          <VIPSection />
        </section>

        {/* Featured & Most Read Row */}
        <section className="mt-12 px-4 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Featured */}
            <div className="lg:col-span-2">
              <SectionHeader title="Em Destaque" icon={Flame} />
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {mangaData.slice(0, 4).map(manga => (
                  <MangaCard key={manga.id} manga={manga} />
                ))}
              </div>
            </div>

            {/* Most Read */}
            <div>
              <SectionHeader title="Mais Lidos" icon={Crown} />
              <div className="flex flex-col gap-3">
                {mostRead.map((manga, index) => (
                  <RankedCard key={manga.id} manga={manga} rank={index + 1} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Best Rated */}
        <section className="mt-12 px-4 md:px-0">
          <SectionHeader title="Melhores Avaliados" icon={Star} />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {bestRated.map(manga => (
              <MangaCard key={manga.id} manga={manga} />
            ))}
          </div>
        </section>

        {/* New Titles */}
        <section className="mt-12 px-4 md:px-0">
          <SectionHeader title="Novos Títulos" icon={Sparkles} />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {newTitles.map(manga => (
              <MangaCard key={manga.id} manga={manga} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Index;
