import './index.css';
import { createIcons, Maximize, Minimize, ArrowLeft, Leaf, Sparkles, History, Map as MapIcon, BookOpen, ChevronRight, Search } from 'lucide';

// --- DATA ---
interface WordEntry { id: number; tupi: string; portuguese: string; meaning: string; category: string; }
const TUPI_WORDS: WordEntry[] = [
  { id: 101, tupi: "Ibá + cati", portuguese: "Abacaxi", meaning: "Ibá (fruta) + cati (cheirosa). Literalmente, a fruta que exala perfume.", category: "Alimentos" },
  { id: 102, tupi: "Pira + oca", portuguese: "Pipoca", meaning: "Pira (pele) + oca (rebentada). A pele que estoura ao calor.", category: "Alimentos" },
  { id: 103, tupi: "Mani + oca", portuguese: "Mandioca", meaning: "Extraído da lenda de Mani (uma criança divina) e sua 'oca' (casa/túmulo).", category: "Alimentos" },
  { id: 104, tupi: "Guara + ná", portuguese: "Guaraná", meaning: "Wara'ná: a fruta que parece com olhos humanos (o que abre os olhos).", category: "Alimentos" },
  { id: 105, tupi: "Ka'a + py", portuguese: "Capim", meaning: "Ka'a (folha/mata) + py (fina). A folha fina da mata.", category: "Alimentos" },
  { id: 106, tupi: "Ia + ca + ré", portuguese: "Jacaré", meaning: "Aquele que olha de lado ou aquele que é torto.", category: "Animais" },
  { id: 107, tupi: "Caapi + uara", portuguese: "Capivara", meaning: "Caapi (capim) + uara (comedor). O senhor comedor de capim.", category: "Animais" },
  { id: 108, tupi: "Ta + nandua", portuguese: "Tamanduá", meaning: "O caçador de formigas (tá = formiga).", category: "Animais" },
  { id: 109, tupi: "Pi + ranha", portuguese: "Piranha", meaning: "Pira (peixe) + anha (dente). O peixe com dentes.", category: "Animais" },
  { id: 110, tupi: "Ua + rará", portuguese: "Aracaju", meaning: "Arara (pássaro) + acayu (caju). Onde as araras comem caju.", category: "Animais" },
  { id: 111, tupi: "Kari + oka", portuguese: "Carioca", meaning: "Kari (homem branco) + oka (casa). Originalmente, a casa construída pelo invasor.", category: "Lugares" },
  { id: 112, tupi: "Y + panema", portuguese: "Ipanema", meaning: "Y (água) + panema (azarada). Água onde não dá peixe.", category: "Lugares" },
  { id: 113, tupi: "Tuju + ca", portuguese: "Tijuca", meaning: "Tuju (lama/charco) + ca (local). O vale do pântano.", category: "Lugares" },
  { id: 114, tupi: "Ity + ba", portuguese: "Curitiba", meaning: "Kuri (pinheiro) + tyba (lugar cheio de). Lugar de muitos pinheiros.", category: "Lugares" },
  { id: 115, tupi: "Para + nã", portuguese: "Paraná", meaning: "O rio que é como o mar (rio grande).", category: "Lugares" },
  { id: 116, tupi: "Sa + uá", portuguese: "Saudade", meaning: "Embora a palavra seja latina, o conceito de 'estar só' no Tupi influenciou o uso poético brasileiro.", category: "Natureza" },
  { id: 117, tupi: "Gua + yró", portuguese: "Bairro", meaning: "Muitos nomes de bairros vêm de descrições geográficas indígenas.", category: "Natureza" },
  { id: 118, tupi: "Ta + ba", portuguese: "Taba", meaning: "A aldeia, a reunião de casas.", category: "Natureza" },
];

const HOME_CARDS = [
  { id: 1, title: "O português que a gente fala é metade Tupi!", subtitle: "Um DNA linguístico único.", content: "Quando você come uma pipoca ou vê uma capivara, está falando Tupi sem saber! Nossa língua é um tecido bordado por sons nativos que deram ao português do Brasil uma musicalidade e um vocabulário que não existem em nenhum outro lugar do mundo.", color: "from-gold/20 to-transparent" },
  { id: 2, title: "O \"tempero\" indígena no nosso idioma.", subtitle: "Dia Mundial da Língua Portuguesa.", content: "Mais que palavras, o Tupi trouxe uma nova forma de ver a terra. Nomes de rios, cidades, pássaros e sentimentos. Celebrar a língua portuguesa no Brasil é, acima de tudo, honrar as vozes que já ecoavam aqui muito antes de 1500.", color: "from-terracotta/20 to-transparent" }
];

const PANORAMA_CARDS = [
  { id: 3, title: "Uma Língua \"Nativa\"", subtitle: "Família Tupi-Guarani", content: "O Tupi-Guarani não é só uma língua, é uma família gigante de línguas! Imagine que o Tupi é o \"avô\" de muitas línguas que ainda existem hoje. Elas surgiram na Amazônia e se espalharam pelo Brasil inteiro muito antes de qualquer mapa existir. Era o jeito que todo mundo se entendia por aqui!", color: "bg-white/5" },
  { id: 4, title: "Sotaque Tupi?", subtitle: "DNA Indígena", content: "O jeito que a gente fala português no Brasil é diferente de Portugal porque os indígenas \"emprestaram\" sons e nomes para a nossa língua. Nosso sotaque tem DNA indígena!", color: "bg-terracotta/20 border-l-8 border-terracotta" },
  { id: 5, title: "Língua Geral", subtitle: "Mistura Brasileira", content: "Antigamente, quase todo mundo no Brasil falava uma mistura de Tupi com Português chamada Nheengatu. Era a língua oficial da galera nas ruas, festas e batalhas!", color: "bg-[#283618]/40 border-l-8 border-[#283618]" }
];

const MAPA_CARDS = [
  { id: 6, title: "1500: Soberania Tupi", subtitle: "A Língua da Terra", content: "Em 1500, a língua Tupi era a dona do Brasil. Do litoral ao planalto, era o idioma do comércio, da diplomacia e da vida cotidiana. O Português era apenas a língua dos navios e dos primeiros colonos, que precisavam aprender Tupi para sobreviver.", color: "bg-white/5" },
  { id: 7, title: "2026: A Alma Invisível", subtitle: "Legado Eterno", content: "Hoje, restam poucas ilhas de Nheengatu e línguas irmãs. Mas a alma do Tupi sobreviveu dentro do nosso português brasileiro, escondida nos nomes de quase tudo que nos cerca: cidades, frutas, animais e até no nosso jeito de falar.", color: "bg-white/5 opacity-80" }
];

const CURIOSITY_CARDS = [
  { id: 8, title: "Línguas Derivadas", subtitle: "Herança Viva", content: "O Tupi Antigo deu origem ao Nheengatu (Amazônia), ao Guarani (Sul/Paraguai) e influenciou fortemente o 'dialeto caipira' com sua fonética única.", color: "bg-white/5" },
  { id: 9, title: "Nomes Galácticos", subtitle: "Significados Tupi", content: "Você conhece algum Kauê, Iara ou Cauã? Esses nomes são Tupi e significam: Kauê (Gavião), Iara (Senhora das Águas) e Cauã (Falcão)!", color: "bg-white/5" },
  { id: 10, title: "Nossa Fauna e Flora", subtitle: "Nomes Nativos", content: "Mais de 80% dos nomes de animais e plantas nativas do Brasil são de origem Tupi-Guarani. É a maior contribuição indígena para a ciência biológica popular.", color: "bg-white/5" },
  { id: 11, title: "O Tupi é a nossa identidade.", subtitle: "Yvy Marãe'ỹ", content: "Cada vez que dizemos \"Carioca\", \"Abacaxi\" ou \"Tamanduá\", estamos mantendo viva uma herança milenar. Somos todos, em alguma medida, falantes de Tupi. É a alma que pulsa no nosso falar cotidiano.", color: "bg-terracotta" }
];

// --- STATE ---
let activeSection: "home" | "panorama" | "mapa" | "dicionario" | "curiosidades" = "home";
let searchTerm = "";
let selectedCategory: string | null = null;
let expandedCard: number | null = null;
let isFullscreen = false;
let mapEra: "1500" | "2026" = "1500";

// --- RENDERERS ---
function setSection(section: any) {
  activeSection = section;
  render();
}
(window as any).setSection = setSection;

function openCard(id: number) {
  expandedCard = id;
  render();
}
(window as any).openCard = openCard;

function closeCard(e?: Event) {
  if (e) e.stopPropagation();
  expandedCard = null;
  render();
}
(window as any).closeCard = closeCard;

function toggleEra() {
  mapEra = mapEra === "1500" ? "2026" : "1500";
  render();
}
(window as any).toggleEra = toggleEra;

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(err => console.error(err));
    isFullscreen = true;
  } else {
    document.exitFullscreen();
    isFullscreen = false;
  }
  render();
}
(window as any).toggleFullscreen = toggleFullscreen;

function setSearch(val: string) {
  searchTerm = val;
  renderDicionario(); // Partial render
}
(window as any).setSearch = setSearch;

function setCategory(cat: string) {
  selectedCategory = selectedCategory === cat ? null : cat;
  renderDicionario(); // Partial render
}
(window as any).setCategory = setCategory;

function renderSectionWrapper(title: string, content: string) {
  return `
    <div class="max-w-6xl mx-auto px-6 py-12 min-h-[80vh] flex flex-col fade-in">
      <div class="flex items-center justify-between gap-4 mb-10">
        <div class="flex items-center gap-6">
          <button onclick="setSection('home')" class="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-gold shadow-lg transition-all z-20">
            <i data-lucide="arrow-left" class="w-8 h-8 pointer-events-none"></i>
          </button>
          <h2 class="text-4xl md:text-5xl font-serif font-black text-gold uppercase tracking-tight">${title}</h2>
        </div>
      </div>
      ${content}
    </div>
  `;
}

function renderHome() {
  return `
    <main class="relative z-10 min-h-screen flex flex-col items-center justify-center p-6 text-center fade-in">
      <div class="mb-12 transition-transform duration-500 hover:scale-[1.01]">
        <div class="inline-block mb-6 px-6 py-2 bg-gold text-deep-green font-black rounded-full uppercase tracking-widest text-sm animate-bounce">
          🎉 Especial: 05 de Maio • Dia Mundial da Língua Portuguesa
        </div>
        <div class="w-32 h-32 bg-terracotta rounded-full flex items-center justify-center mb-8 mx-auto shadow-[0_0_50px_rgba(192,90,48,0.4)] border-4 border-gold">
          <i data-lucide="leaf" class="w-16 h-16 text-gold"></i>
        </div>
        <h1 class="text-7xl md:text-9xl font-serif font-black text-gold tracking-tighter leading-none mb-6 drop-shadow-2xl italic">
          Tupi-Guarani
        </h1>
        <div class="flex flex-col gap-8 mb-16 relative">
          ${HOME_CARDS.map(c => `
            <div onclick="openCard(${c.id})" class="cursor-pointer p-8 md:p-12 rounded-[3.5rem] bg-gradient-to-br ${c.color} border border-white/5 backdrop-blur-sm hover:border-gold/30 hover:bg-white/5 transition-all group relative overflow-hidden max-w-4xl mx-auto w-full">
              <div class="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
                <i data-lucide="sparkles" class="w-12 h-12 text-gold"></i>
              </div>
              <h2 class="text-3xl md:text-5xl font-serif font-black text-white leading-tight mb-4 text-left">${c.title}</h2>
              <p class="text-xl text-stone-400 font-light text-left flex items-center gap-3">
                <span class="w-8 h-[1px] bg-gold/50"></span>
                ${c.subtitle}
              </p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
        ${[
          { id: "panorama", title: "O Início", icon: "history", color: "bg-[#283618]" },
          { id: "mapa", title: "Onde Estão?", icon: "map", color: "bg-[#c05a30]" },
          { id: "dicionario", title: "Gírias Antigas", icon: "book-open", color: "bg-[#f2b705] text-[#020a02]" },
          { id: "curiosidades", title: "Fatos Insanos", icon: "sparkles", color: "bg-white/10" }
        ].map(b => `
          <button onclick="setSection('${b.id}')" class="flex flex-col items-center justify-center p-10 rounded-[3rem] ${b.color} shadow-2xl transition-all group relative overflow-hidden border border-white/10 hover:-translate-y-2 hover:scale-[1.02]">
            <div class="mb-6 transform group-hover:scale-125 transition-transform duration-500">
              <i data-lucide="${b.icon}" class="w-8 h-8 pointer-events-none"></i>
            </div>
            <span class="font-bold text-2xl uppercase tracking-widest pointer-events-none">${b.title}</span>
            <div class="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
              <i data-lucide="chevron-right" class="w-8 h-8"></i>
            </div>
          </button>
        `).join('')}
      </div>
    </main>
  `;
}

function renderPanorama() {
  const p0 = PANORAMA_CARDS[0];
  const pOthers = PANORAMA_CARDS.slice(1);
  return renderSectionWrapper("A Árvore Tupi", `
    <div class="grid md:grid-cols-2 gap-12 text-2xl items-center">
      <div onclick="openCard(${p0.id})" class="${p0.color} backdrop-blur-xl p-12 rounded-[3.5rem] border border-white/10 shadow-inner cursor-pointer hover:bg-white/10 transition-all group fade-in-up">
        <h2 class="text-4xl font-serif font-bold mb-8 text-gold italic">${p0.title}</h2>
        <p class="text-xl text-stone-400 mb-6 font-bold uppercase tracking-widest flex items-center gap-3">
          <span class="w-8 h-[1px] bg-gold/50"></span>
          ${p0.subtitle}
        </p>
        <p class="leading-relaxed text-stone-300 line-clamp-4">${p0.content}</p>
      </div>
      <div class="space-y-8 fade-in-up" style="animation-delay: 0.1s">
        ${pOthers.map(card => `
          <div onclick="openCard(${card.id})" class="p-10 rounded-[3rem] border border-white/5 backdrop-blur-sm cursor-pointer hover:bg-white/10 transition-all group ${card.color}">
            <h2 class="text-3xl font-bold mb-4">${card.title}</h2>
            <p class="text-xl text-stone-400 font-bold mb-2 flex items-center gap-3">
              <span class="w-6 h-[1px] bg-gold/50"></span>
              ${card.subtitle}
            </p>
            <p class="text-stone-300 font-light line-clamp-2">${card.content}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `);
}

function renderMapa() {
  return renderSectionWrapper("A Retração Cultural", `
    <div class="grid md:grid-cols-2 gap-12 text-2xl items-start fade-in-up">
      <div class="space-y-12">
        ${MAPA_CARDS.map(card => `
          <div onclick="openCard(${card.id})" class="p-12 border border-white/10 rounded-[4rem] cursor-pointer hover:bg-white/5 transition-all group ${card.color}">
            <h2 class="text-5xl font-serif text-gold mb-8 italic">${card.title.split(":")[0]}</h2>
            <p class="text-xl text-stone-400 font-bold mb-4 uppercase tracking-widest">${card.subtitle}</p>
            <p class="text-stone-300 leading-relaxed line-clamp-3">${card.content}</p>
          </div>
        `).join('')}
      </div>

      <div class="relative group fade-in-up" style="animation-delay: 0.1s">
        <div class="aspect-square bg-white/5 rounded-[4rem] border border-white/5 overflow-hidden relative shadow-inner flex flex-col items-center justify-center">
          <div class="absolute inset-0 z-0 opacity-10 pointer-events-none overflow-hidden">
            <svg width="100%" height="100%">
              <rect width="100%" height="100%" fill="url(#indigenous-pattern)" />
            </svg>
          </div>
          <div class="absolute inset-20 border-2 border-gold/20 rounded-full animate-[pulse_4s_infinite]"></div>
          <div class="absolute inset-40 border-2 border-gold/10 rounded-full animate-[pulse_6s_infinite]"></div>
          
          <div class="text-center p-12 z-10 transition-all duration-700" style="transform: ${mapEra === '1500' ? 'scale(1) rotate(0deg)' : 'scale(0.8) rotate(180deg)'}">
            <div class="w-48 h-48 bg-gold/10 rounded-full flex items-center justify-center mb-10 mx-auto">
              <i data-lucide="map" class="w-24 h-24 text-gold" style="transform: ${mapEra === '1500' ? 'rotate(0deg)' : 'rotate(180deg)'}"></i>
            </div>
            <h4 class="text-6xl font-serif font-black text-gold mb-6 italic" style="transform: ${mapEra === '1500' ? 'rotate(0deg)' : 'rotate(180deg)'}">${mapEra}</h4>
          </div>
          <div class="z-20 mt-4">
             <button onclick="toggleEra()" class="px-12 py-6 bg-gold text-deep-green font-black rounded-full uppercase tracking-widest text-lg hover:scale-105 transition-all shadow-2xl relative">
              Alternar Era
             </button>
          </div>
        </div>
      </div>
    </div>
  `);
}

function renderDicionarioContent() {
  const words = TUPI_WORDS.filter(w => 
    (w.portuguese.toLowerCase().includes(searchTerm.toLowerCase()) || 
     w.tupi.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (!selectedCategory || w.category === selectedCategory)
  );

  return `
    <div class="mb-12 flex flex-col md:flex-row gap-6 fade-in-up">
      <div class="relative flex-grow">
        <i data-lucide="search" class="absolute left-8 top-1/2 -translate-y-1/2 text-gold w-10 h-10 pointer-events-none"></i>
        <input 
          id="dicionario-search"
          type="text" 
          placeholder="Qual palavra você quer decifrar?" 
          class="w-full pl-24 pr-8 py-8 rounded-[3rem] bg-white/5 border border-white/10 focus:ring-4 focus:ring-gold/30 focus:outline-none transition-all text-3xl text-white backdrop-blur-md"
          value="${searchTerm}"
          oninput="setSearch(this.value)"
        />
      </div>
      <div class="flex gap-4 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
        ${["Natureza", "Alimentos", "Lugares", "Animais"].map(cat => `
          <button
            onclick="setCategory('${cat}')"
            class="px-10 py-6 rounded-[2.5rem] whitespace-nowrap transition-all text-2xl font-black uppercase tracking-widest ${
              selectedCategory === cat 
                ? "bg-gold text-deep-green" 
                : "bg-white/5 text-stone-500 border border-white/10 hover:border-gold"
            }"
          >
            ${cat}
          </button>
        `).join('')}
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
      ${words.map(w => `
        <div onclick="openCard(${w.id})" class="bg-white/5 p-12 rounded-[4rem] border border-white/5 group hover:bg-white/10 hover:border-gold/30 transition-all shadow-2xl relative overflow-hidden cursor-pointer fade-in">
          <div class="absolute -top-6 -right-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <i data-lucide="leaf" class="w-32 h-32 text-gold"></i>
          </div>
          <div class="flex justify-between items-start mb-8 relative z-10">
            <h4 class="text-5xl font-serif font-black text-gold italic">${w.portuguese}</h4>
            <span class="text-sm font-black px-4 py-2 bg-terracotta rounded-xl text-white uppercase tracking-widest">${w.category}</span>
          </div>
          <p class="text-2xl font-mono text-stone-500 mb-8 flex items-center gap-3 relative z-10">
            <i data-lucide="history" class="w-8 h-8"></i> ${w.tupi}
          </p>
          <p class="text-3xl text-stone-300 leading-relaxed font-light line-clamp-2 relative z-10">${w.meaning}</p>
        </div>
      `).join('')}
    </div>
  `;
}

function renderDicionario() {
  const container = document.getElementById('dicionario-content');
  if (container) {
    container.innerHTML = renderDicionarioContent();
    createIcons({ icons: { Search, Leaf, History } });

    // restore focus to input
    const input = document.getElementById('dicionario-search') as HTMLInputElement;
    if (input) {
      input.focus();
      const val = input.value;
      input.value = '';
      input.value = val;
    }
  } else {
    return renderSectionWrapper("Nosso DNA na Fala", `<div id="dicionario-content">${renderDicionarioContent()}</div>`);
  }
  return '';
}

function renderCuriosidades() {
  const c3 = CURIOSITY_CARDS[3];
  return renderSectionWrapper("Você Sabia?", `
    <div class="grid md:grid-cols-3 gap-8 mb-16 fade-in-up">
      ${CURIOSITY_CARDS.slice(0, 3).map(item => `
        <div onclick="openCard(${item.id})" class="bg-white/5 p-12 rounded-[4rem] border border-white/10 hover:border-gold/30 transition-all text-center flex flex-col items-center group cursor-pointer shadow-2xl overflow-hidden">
          <div class="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-8 group-hover:bg-gold/20 transition-all border border-white/10">
            <i data-lucide="sparkles" class="w-12 h-12 text-gold"></i>
          </div>
          <h2 class="text-3xl font-serif font-black text-gold mb-4 italic">${item.title}</h2>
          <p class="text-sm font-black uppercase tracking-widest text-stone-500 mb-6">${item.subtitle}</p>
          <p class="text-stone-300 text-lg leading-relaxed line-clamp-3 italic">"${item.content}"</p>
        </div>
      `).join('')}
    </div>
    
    ${c3 ? `
      <div onclick="openCard(${c3.id})" class="bg-terracotta p-16 rounded-[4rem] text-center shadow-[0_30px_100px_rgba(192,90,48,0.2)] cursor-pointer hover:scale-[1.01] transition-all group overflow-hidden relative fade-in-up" style="animation-delay: 0.1s">
        <div class="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
          <i data-lucide="leaf" class="w-48 h-48 text-white rotate-12"></i>
        </div>
        <h2 class="text-5xl font-serif font-black mb-8 italic text-white relative z-10">${c3.title}</h2>
        <p class="text-xl max-w-4xl mx-auto font-medium leading-relaxed opacity-90 text-stone-100 relative z-10">${c3.content.split(".")[0]}.</p>
      </div>
    ` : ''}
  `);
}

function renderModal() {
  if (expandedCard === null) return '';

  const allCards = [...HOME_CARDS, ...PANORAMA_CARDS, ...MAPA_CARDS, ...CURIOSITY_CARDS];
  let card: any = allCards.find(c => c.id === expandedCard);
  if (!card) {
    const word = TUPI_WORDS.find(w => w.id === expandedCard);
    if (word) {
      card = { id: word.id, title: word.portuguese, subtitle: word.tupi, content: word.meaning };
    }
  }
  if (!card) return '';

  return `
    <div onclick="closeCard(event)" class="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-deep-green/95 backdrop-blur-2xl cursor-pointer fade-in">
      <div onclick="event.stopPropagation()" class="w-full max-w-4xl bg-[#0a120a] border border-gold/20 rounded-[4rem] p-12 md:p-20 relative overflow-hidden shadow-2xl scale-up">
        <div class="absolute inset-0 z-0 opacity-10 pointer-events-none overflow-hidden">
          <svg width="100%" height="100%"><rect width="100%" height="100%" fill="url(#indigenous-pattern)" /></svg>
        </div>
        <button onclick="closeCard(event)" class="absolute top-10 right-10 p-4 rounded-full bg-white/10 hover:bg-white/20 text-gold transition-all z-20 cursor-pointer">
          <i data-lucide="arrow-left" class="w-8 h-8 pointer-events-none"></i>
        </button>

        <div class="relative z-10 flex flex-col items-start text-left">
          <div class="w-20 h-20 bg-gold rounded-3xl flex items-center justify-center mb-10 shadow-[0_0_30px_rgba(242,183,5,0.3)]">
            <i data-lucide="leaf" class="w-10 h-10 text-deep-green"></i>
          </div>
          <h2 class="text-4xl md:text-7xl font-serif font-black text-gold mb-8 leading-tight italic">${card.title}</h2>
          <p class="text-2xl text-stone-400 font-bold mb-10 flex items-center gap-4">
             <span class="w-12 h-1 bg-terracotta"></span>
             ${card.subtitle}
          </p>
          <div class="text-2xl md:text-3xl text-stone-200 leading-relaxed font-light space-y-6">
            <p>${card.content}</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function render() {
  const root = document.getElementById('root');
  if (!root) return;

  root.innerHTML = `
    <button onclick="toggleFullscreen()" class="fixed top-6 right-6 z-50 p-4 rounded-full bg-gold/10 hover:bg-gold/20 text-gold border border-gold/30 backdrop-blur-md transition-all shadow-xl" title="Alternar Tela Cheia">
      <i data-lucide="${isFullscreen ? 'minimize' : 'maximize'}" class="w-6 h-6"></i>
    </button>
    <div id="content-container">
      ${activeSection === 'home' ? renderHome() : ''}
      ${activeSection === 'panorama' ? renderPanorama() : ''}
      ${activeSection === 'mapa' ? renderMapa() : ''}
      ${activeSection === 'dicionario' ? renderDicionario() : ''}
      ${activeSection === 'curiosidades' ? renderCuriosidades() : ''}
    </div>
    <div id="modal-container">
      ${renderModal()}
    </div>
  `;

  createIcons({
    icons: { Maximize, Minimize, ArrowLeft, Leaf, Sparkles, History, MapIcon, BookOpen, ChevronRight, Search }
  });
}

// Initial render
document.addEventListener("DOMContentLoaded", () => {
  render();
});
