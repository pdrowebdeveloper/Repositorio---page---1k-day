import React, { useState, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import MaterialInsideSection from './components/MaterialInsideSection';
import CharactersSection from './components/CharactersSection';
import BenefitsSection from './components/BenefitsSection';
import TestimonialsSection from './components/TestimonialsSection';
import TargetAudienceSection from './components/TargetAudienceSection';
import BonusSection from './components/BonusSection';
import OfferSection from './components/OfferSection';
import MentorSection from './components/MentorSection';
import GuaranteeSection from './components/GuaranteeSection';
import FooterSection from './components/FooterSection';
import { ShieldCheck, Lock, CheckCircle2, Ticket, Sparkles, CreditCard, X, QrCode, Mail } from 'lucide-react';

export default function App() {
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'info' | 'payment' | 'success'>('info');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [currentDateString, setCurrentDateString] = useState('');

  useEffect(() => {
    const today = new Date();
    // Default format in Portuguese: "03 de junho de 2026"
    const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'long', year: 'numeric' };
    const formatted = today.toLocaleDateString('pt-BR', options);
    setCurrentDateString(formatted);
  }, []);

  // Smooth Scroll handler to pull user to the central Offer card
  const scrollToOffer = () => {
    const offerElement = document.getElementById('oferta');
    if (offerElement) {
      offerElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleOpenCheckout = () => {
    window.location.href = 'https://pay.wiapy.com/gnzMhf39hB';
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkoutStep === 'info') {
      setCheckoutStep('payment');
    } else if (checkoutStep === 'payment') {
      setCheckoutStep('success');
    }
  };

  return (
    <div className="min-h-screen bg-[#fcf9f2] font-sans antialiased text-stone-850 selection:bg-junina-orange selection:text-white relative">
      


      {/* 1. HERO SECTION */}
      <HeroSection onCtaClick={scrollToOffer} />

      {/* 2. PERSONAGENS / PEÇAS DA COLEÇÃO */}
      <CharactersSection onCtaClick={scrollToOffer} />

      {/* 1.5. VEJA POR DENTRO O ENTREGÁVEL */}
      <MaterialInsideSection onCtaClick={scrollToOffer} />

      {/* 3. BENEFÍCIOS / POR QUE VOCÊ VAI AMAR */}
      <BenefitsSection />

      {/* 4. DEPOIMENTOS / QUEM JÁ CRIOU, RECOMENDA */}
      <TestimonialsSection onCtaClick={scrollToOffer} />

      {/* 4.2. PARA QUEM É INDICADO */}
      <TargetAudienceSection onCtaClick={scrollToOffer} />

      {/* 4.5. BÔNUS ESPECIAIS (Ancoragem de Grátis) */}
      <BonusSection />

      {/* 5. PLANO / OFERTA / PREÇO (Strictly above FAQ/Mentor section) */}
      <OfferSection onCtaClick={handleOpenCheckout} />

      {/* 5.5. MENTOR PRESENTATION SECTION (Strictly above FAQ section) */}
      <MentorSection onCtaClick={scrollToOffer} />

      {/* 6.5. GARANTIA */}
      <GuaranteeSection onCtaClick={scrollToOffer} />

      {/* 7. CTA FINAL / RODAPÉ */}
      <FooterSection />


      {/* --- IN-APP SECURE CHECKOUT SIMULATION MODAL --- */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          
          <div 
            className="bg-white rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl stitch-border border border-junina-bege relative animate-scale-up"
            style={{ animation: 'scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            {/* Header decor */}
            <div className="bg-junina-dark p-4 text-center text-white relative">
              <button 
                onClick={() => setShowCheckout(false)}
                className="absolute top-4 right-4 text-white/70 hover:text-white focus:outline-none cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="inline-flex items-center gap-1.5 text-xs text-junina-yellow font-bold uppercase tracking-wider select-none">
                <Ticket className="w-4 h-4" />
                Inscrição Segura
              </div>
              <h4 className="font-title text-base font-bold text-amber-50 mt-1 select-none">
                Checkout Coleção Junina
              </h4>
            </div>

            {/* Steps tracker progress dot bar */}
            <div className="bg-amber-50/50 py-2.5 px-6 border-b border-junina-bege/30 flex items-center justify-center gap-4 text-xs font-semibold text-junina-terracotta select-none">
              <span className={`pb-0.5 ${checkoutStep === 'info' ? 'border-b-2 border-junina-orange font-bold text-junina-orange' : ''}`}>1. Identificação</span>
              <span>➔</span>
              <span className={`pb-0.5 ${checkoutStep === 'payment' ? 'border-b-2 border-junina-orange font-bold text-junina-orange' : ''}`}>2. Pagamento</span>
              <span>➔</span>
              <span className={`pb-0.5 ${checkoutStep === 'success' ? 'border-b-2 border-junina-orange font-bold text-junina-orange' : ''}`}>3. Acesso</span>
            </div>

            {/* STEP 1: INFO FORM */}
            {checkoutStep === 'info' && (
              <form onSubmit={handleNextStep} className="p-6">
                <div className="mb-4">
                  <label className="block text-xs font-bold uppercase tracking-wider text-junina-brown/80 mb-1.5 select-none">Seu Nome Completo</label>
                  <input
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Ex: Maria Eduarda Souza"
                    className="w-full bg-amber-50/20 border-2 border-junina-bege rounded-xl px-4 py-2.5 text-sm font-semibold text-junina-brown focus:border-junina-orange focus:outline-none"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-xs font-bold uppercase tracking-wider text-junina-brown/80 mb-1.5 select-none">Seu melhor E-mail</label>
                  <p className="text-[10px] text-junina-terracotta/70 mb-1.5 font-semibold">Os arquivos digitais em PDF e bônus serão enviados para este endereço!</p>
                  <input
                    type="email"
                    required
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="Ex: maria.croche@gmail.com"
                    className="w-full bg-amber-50/20 border-2 border-junina-bege rounded-xl px-4 py-2.5 text-sm font-semibold text-junina-brown focus:border-junina-orange focus:outline-none"
                  />
                </div>

                <div className="p-3.5 bg-junina-bege/35 rounded-xl border border-dashed border-junina-terracotta/20 mb-6 flex gap-2">
                  <div className="text-xl shrink-0 select-none">🎁</div>
                  <div>
                    <h6 className="font-title text-xs font-extrabold text-junina-brown">Brinde Premium Garantido:</h6>
                    <p className="text-[11px] text-junina-terracotta leading-tight mt-0.5">Acompanha etiquetas juninas prontas para impressão e venda!</p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-junina-orange hover:bg-junina-red text-white font-title font-bold text-sm uppercase tracking-wider rounded-2xl transition shadow-md cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Avançar para Pagamento</span>
                  <span>➔</span>
                </button>
              </form>
            )}

            {/* STEP 2: PAYMENT TYPE OPTIONS */}
            {checkoutStep === 'payment' && (
              <form onSubmit={handleNextStep} className="p-6">
                
                {/* Product Summary Box */}
                <div className="mb-4 bg-amber-50/40 border border-junina-bege rounded-xl p-3 flex items-center justify-between text-xs select-none">
                  <div>
                    <span className="font-bold text-junina-brown">Coleção Junina da Lulu</span>
                    <p className="text-junina-terracotta text-[10px] font-semibold">37 receitas + guias passo a passo</p>
                  </div>
                  <span className="font-title font-extrabold text-junina-red text-base">R$ 17,90</span>
                </div>

                {/* Method selector tab */}
                <div className="grid grid-cols-2 gap-2 mb-6 select-none">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('pix')}
                    className={`py-3.5 rounded-xl border-2 font-title font-bold text-xs uppercase transition tracking-wider flex flex-col items-center justify-center gap-1 cursor-pointer ${
                      paymentMethod === 'pix' 
                        ? 'border-junina-orange bg-junina-orange/5 text-junina-orange' 
                        : 'border-junina-bege text-junina-terracotta hover:border-junina-bege/80'
                    }`}
                  >
                    <QrCode className="w-5 h-5" />
                    Pix (Liberador Instantâneo)
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-3.5 rounded-xl border-2 font-title font-bold text-xs uppercase transition tracking-wider flex flex-col items-center justify-center gap-1 cursor-pointer ${
                      paymentMethod === 'card' 
                        ? 'border-junina-orange bg-junina-orange/5 text-junina-orange' 
                        : 'border-junina-bege text-junina-terracotta hover:border-junina-bege/80'
                    }`}
                  >
                    <CreditCard className="w-5 h-5" />
                    Cartão de Crédito
                  </button>
                </div>

                {/* Sub UI depending on Pix or Card */}
                {paymentMethod === 'pix' ? (
                  <div className="mb-6 p-4 bg-amber-50/50 rounded-xl text-center flex flex-col items-center">
                    <div className="w-28 h-28 bg-white border-2 border-junina-bege rounded-lg p-2 flex items-center justify-center mb-3 text-2xl select-none" title="Mocked QR Code">
                      🏁📱🛒
                    </div>
                    <span className="text-xs font-bold text-junina-brown block">QR Code e chave Copia/Cola criados.</span>
                    <p className="text-[11px] text-junina-terracotta leading-tight mt-1 font-semibold max-w-xs">Pague em qualquer app bancário. O material é enviado imediatamente após o processamento.</p>
                  </div>
                ) : (
                  <div className="space-y-3 mb-6">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-junina-brown/80 mb-1 select-none">Número do Cartão</label>
                      <input
                        type="text"
                        required
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4444 4444 4444 4444"
                        className="w-full bg-amber-50/10 border border-junina-bege rounded-lg px-3 py-2 text-xs font-semibold text-junina-brown focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-junina-brown/80 mb-1 select-none">Validade</label>
                        <input
                          type="text"
                          required
                          placeholder="MM/AA"
                          className="w-full bg-amber-50/10 border border-junina-bege rounded-lg px-3 py-2 text-xs font-semibold text-junina-brown focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-junina-brown/80 mb-1 select-none">CVC</label>
                        <input
                          type="text"
                          required
                          placeholder="123"
                          className="w-full bg-amber-50/10 border border-junina-bege rounded-lg px-3 py-2 text-xs font-semibold text-junina-brown focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-4 bg-[#43a047] hover:bg-emerald-700 text-white font-title font-bold text-sm uppercase tracking-wider rounded-2xl transition shadow-md cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-5 h-5 stroke-[2.5px]" />
                  <span>Finalizar Pagamento (R$ 17,90)</span>
                </button>
              </form>
            )}

            {/* STEP 3: CONGRATS SCREEN */}
            {checkoutStep === 'success' && (
              <div className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-400 text-emerald-600 flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <CheckCircle2 className="w-9 h-9 stroke-[2.5px]" />
                </div>
                
                <h4 className="font-title text-xl font-bold text-junina-brown mb-2 select-none">
                  Inscrição Confirmada! 🎉
                </h4>
                
                <p className="text-xs text-junina-terracotta leading-relaxed font-semibold max-w-sm mx-auto mb-6">
                  Parabéns, <span className="text-junina-brown font-extrabold">{buyerName}</span>! O recebimento foi verificado com sucesso. Acabamos de disparar os materiais digitais para seu e-mail:
                  <span className="block text-junina-brown font-extrabold mt-1 underline decoration-junina-orange">{buyerEmail}</span>
                </p>

                <div className="bg-emerald-50 rounded-xl p-3.5 border border-emerald-200 flex items-start gap-2.5 text-left text-xs text-emerald-800 font-semibold max-w-sm mx-auto mb-6">
                  <span className="text-lg select-none">📩</span>
                  <div>
                    <span className="font-extrabold">O que procurar na sua caixa de entrada:</span>
                    <p className="text-[11px] text-emerald-900/80 leading-tight mt-0.5">Um e-mail da &quot;Coleção Junina da Lulu&quot; contendo os links de download dos PDFs ilustrados e o roteiro das videoaulas.</p>
                  </div>
                </div>

                <button
                  onClick={() => setShowCheckout(false)}
                  className="w-full py-3 bg-junina-dark hover:bg-black text-amber-50 font-title font-bold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer"
                >
                  Começar a tecer agora mesmo 🧶
                </button>
              </div>
            )}

            {/* Trust logos on footer of modal */}
            <div className="bg-amber-50/30 p-3 text-center text-[10px] text-junina-terracotta/60 border-t border-junina-bege/35 flex items-center justify-center gap-2 select-none font-semibold">
              <Lock className="w-3 h-3" />
              <span>Conexão criptografada de alta segurança.</span>
            </div>

          </div>

        </div>
      )}

      {/* Animation instructions style embed */}
      <style>{`
        @keyframes scaleUp {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>

    </div>
  );
}
