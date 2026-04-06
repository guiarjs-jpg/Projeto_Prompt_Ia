/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BarChart3, 
  BrainCircuit, 
  Cloud, 
  Download, 
  FileText, 
  Github, 
  Instagram, 
  LayoutDashboard, 
  Mail, 
  Menu, 
  Phone, 
  Search, 
  ShieldCheck, 
  User, 
  X 
} from "lucide-react";
import Markdown from "react-markdown";
import { analyzePerformance } from "./services/geminiService";
import { cn } from "./lib/utils";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#inicio" },
    { name: "Recursos", href: "#recursos" },
    { name: "Galeria", href: "#galeria" },
    { name: "Contato", href: "#contato" },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
      isScrolled ? "bg-background/80 backdrop-blur-md border-border py-4" : "bg-transparent border-transparent py-6"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand rounded-sm flex items-center justify-center">
            <ShieldCheck className="text-background w-5 h-5" />
          </div>
          <span className="font-display font-bold text-xl tracking-tighter text-brand">ScoutBlack</span>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="text-sm font-medium text-brand-muted hover:text-brand transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <button className="bg-brand text-background px-5 py-2 rounded-full text-sm font-bold hover:opacity-90 transition-opacity">
            Acessar Plataforma
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-brand"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-surface border-b border-border p-6 md:hidden"
          >
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-lg font-medium text-brand-muted"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <button className="w-full bg-brand text-background py-3 rounded-lg font-bold">
                  Acessar Plataforma
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, description, buttonText, onClick, isLoading = false }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-surface border border-border p-8 rounded-2xl flex flex-col h-full"
  >
    <div className="w-12 h-12 bg-brand/5 rounded-xl flex items-center justify-center mb-6 border border-brand/10">
      <Icon className="text-brand w-6 h-6" />
    </div>
    <h3 className="font-display font-bold text-xl mb-4 text-brand">{title}</h3>
    <p className="text-brand-muted text-sm mb-8 flex-grow leading-relaxed">
      {description}
    </p>
    <button 
      onClick={onClick}
      disabled={isLoading}
      className="w-full py-3 border border-border rounded-xl text-sm font-bold hover:bg-brand hover:text-background transition-all flex items-center justify-center gap-2 disabled:opacity-50 text-brand"
    >
      {isLoading ? (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        <>
          {buttonText}
          <LayoutDashboard className="w-4 h-4" />
        </>
      )}
    </button>
  </motion.div>
);

const GalleryItem = ({ src, alt }: { src: string, alt: string }) => (
  <motion.div 
    whileHover={{ scale: 1.02 }}
    className="relative aspect-video rounded-2xl overflow-hidden border border-border group"
  >
    <img 
      src={src} 
      alt={alt} 
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
      <p className="text-sm font-bold text-brand">{alt}</p>
    </div>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);

  const handleAIAnalysis = async () => {
    setIsAnalyzing(true);
    const result = await analyzePerformance("Yuri Alberto", "24 anos, Atacante, Corinthians. 15 gols na temporada, 5 assistências, alta intensidade de pressão, finalização potente.");
    setAnalysis(result);
    setIsAnalyzing(false);
    setShowAnalysisModal(true);
  };

  const handleExport = () => {
    // Mock export
    const content = "Relatório de Desempenho - Yuri Alberto\n\nData: 06/04/2026\nStatus: Excelente";
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "relatorio-yuri-alberto.txt";
    a.click();
  };

  return (
    <div className="min-h-screen bg-background selection:bg-brand selection:text-background text-brand">
      <Navbar />

      {/* Hero Section */}
      <section id="inicio" className="pt-40 pb-20 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-brand/5 border border-brand/10 rounded-full text-xs font-bold tracking-widest uppercase mb-6 text-brand">
                Performance Intelligence
              </span>
              <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tighter mb-8 leading-[1.1] text-brand">
                Análise de Elite para o <br />
                <span className="text-brand-muted italic">Próximo Nível.</span>
              </h1>
              <p className="text-lg md:text-xl text-brand-muted max-w-2xl mx-auto mb-12 leading-relaxed">
                ScoutBlack é a plataforma definitiva de monitoramento para Yuri Alberto. 
                Combinamos dados brutos com inteligência artificial para insights táticos sem precedentes.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="w-full sm:w-auto bg-brand text-background px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform">
                  Começar Agora
                </button>
                <button className="w-full sm:w-auto border border-border px-8 py-4 rounded-full font-bold text-lg hover:bg-surface transition-colors flex items-center justify-center gap-2 text-brand">
                  <Search className="w-5 h-5" />
                  Explorar Dados
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="recursos" className="py-24 bg-surface/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 tracking-tight text-brand">Recursos Inovadores</h2>
              <p className="text-brand-muted">Tecnologia de ponta aplicada ao scout profissional e análise de desempenho individual.</p>
            </div>
            <div className="flex gap-2">
              <div className="w-12 h-1 border-t-2 border-brand"></div>
              <div className="w-12 h-1 border-t-2 border-border"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={Download}
              title="Exportar Relatório"
              description="Gere relatórios técnicos detalhados em formato PDF ou texto para compartilhamento imediato com a comissão técnica."
              buttonText="Exportar"
              onClick={handleExport}
            />
            <FeatureCard 
              icon={BrainCircuit}
              title="Análise com IA"
              description="Nossa IA proprietária processa milhares de pontos de dados para identificar padrões de movimentação e eficácia."
              buttonText="Analisar"
              onClick={handleAIAnalysis}
              isLoading={isAnalyzing}
            />
            <FeatureCard 
              icon={User}
              title="Perfil do Usuário"
              description="Gerencie suas análises salvas e preferências de monitoramento em um painel centralizado e intuitivo."
              buttonText="Entrar"
              onClick={() => alert("Login simulado - Firebase desativado")}
            />
            <FeatureCard 
              icon={Cloud}
              title="Histórico na Nuvem"
              description="Acesse seus dados de qualquer lugar. Sincronização automática de relatórios e métricas de performance."
              buttonText="Salvar"
              onClick={() => alert("Dados salvos localmente")}
            />
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-24">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-12 tracking-tight text-center text-brand">Galeria de Performance</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <GalleryItem src="https://picsum.photos/seed/football1/800/600" alt="Finalização de Precisão" />
            <GalleryItem src="https://picsum.photos/seed/football2/800/600" alt="Movimentação Tática" />
            <GalleryItem src="https://picsum.photos/seed/football3/800/600" alt="Pressão Defensiva" />
            <GalleryItem src="https://picsum.photos/seed/football4/800/600" alt="Treinamento de Explosão" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-brand text-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div>
              <p className="text-4xl md:text-6xl font-display font-black mb-2">15</p>
              <p className="text-xs font-bold uppercase tracking-widest opacity-70">Gols na Temporada</p>
            </div>
            <div>
              <p className="text-4xl md:text-6xl font-display font-black mb-2">89%</p>
              <p className="text-xs font-bold uppercase tracking-widest opacity-70">Eficácia de Passe</p>
            </div>
            <div>
              <p className="text-4xl md:text-6xl font-display font-black mb-2">12.4</p>
              <p className="text-xs font-bold uppercase tracking-widest opacity-70">KM por Jogo</p>
            </div>
            <div>
              <p className="text-4xl md:text-6xl font-display font-black mb-2">05</p>
              <p className="text-xs font-bold uppercase tracking-widest opacity-70">Assistências</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 tracking-tight text-brand">Contato</h2>
              <p className="text-brand-muted text-sm">Entre em contato para consultoria personalizada ou suporte técnico.</p>
            </div>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Mensagem enviada!"); }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Nome Completo" 
                  className="w-full bg-surface border border-border px-6 py-4 rounded-2xl focus:outline-none focus:border-brand transition-colors text-brand"
                  required
                />
                <input 
                  type="email" 
                  placeholder="Email Profissional" 
                  className="w-full bg-surface border border-border px-6 py-4 rounded-2xl focus:outline-none focus:border-brand transition-colors text-brand"
                  required
                />
              </div>
              <textarea 
                rows={5} 
                placeholder="Sua Mensagem..." 
                className="w-full bg-surface border border-border px-6 py-4 rounded-2xl focus:outline-none focus:border-brand transition-colors resize-none text-brand"
                required
              ></textarea>
              <button 
                type="submit"
                className="w-full bg-brand text-background py-5 rounded-2xl font-bold text-lg hover:opacity-90 transition-opacity"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-brand w-6 h-6" />
              <span className="font-display font-bold text-xl tracking-tighter text-brand">ScoutBlack</span>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-8 text-sm text-brand-muted">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>contato@scoutblack.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>(11) 99999-0000</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 border border-border rounded-full flex items-center justify-center hover:bg-surface transition-colors text-brand">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 border border-border rounded-full flex items-center justify-center hover:bg-surface transition-colors text-brand">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border/50 text-center text-xs text-brand-muted">
            <p>ScoutBlack © 2026. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* AI Analysis Modal */}
      <AnimatePresence>
        {showAnalysisModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAnalysisModal(false)}
              className="absolute inset-0 bg-background/90 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-surface border border-border rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-border flex items-center justify-between bg-surface/50 backdrop-blur-md sticky top-0 z-10">
                <div className="flex items-center gap-3">
                  <BrainCircuit className="text-brand w-6 h-6" />
                  <h3 className="font-display font-bold text-xl text-brand">Relatório de IA: Yuri Alberto</h3>
                </div>
                <button 
                  onClick={() => setShowAnalysisModal(false)}
                  className="p-2 hover:bg-border rounded-full transition-colors text-brand"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
                <div className="markdown-body">
                  <Markdown>{analysis}</Markdown>
                </div>
              </div>
              <div className="p-6 border-t border-border bg-surface/50 flex justify-end gap-4">
                <button 
                  onClick={() => setShowAnalysisModal(false)}
                  className="px-6 py-2 border border-border rounded-xl text-sm font-bold hover:bg-border transition-colors text-brand"
                >
                  Fechar
                </button>
                <button 
                  onClick={handleExport}
                  className="px-6 py-2 bg-brand text-background rounded-xl text-sm font-bold hover:opacity-90 transition-opacity flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Baixar Relatório
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
