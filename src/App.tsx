import { useEffect, useState } from 'react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [formData, setFormData] = useState({ nome: '', tel: '', sel: '', msg: '' });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    
    revealEls.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isMobileNavOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isMobileNavOpen]);

  const submitForm = () => {
    let msg = `Olá Dr. Yuri! Gostaria de agendar uma consulta.`;
    if (formData.nome) msg += `\n\nNome: ${formData.nome}`;
    if (formData.tel) msg += `\nTelefone: ${formData.tel}`;
    if (formData.sel) msg += `\nEspecialidade: ${formData.sel}`;
    if (formData.msg) msg += `\nMensagem: ${formData.msg}`;
    window.open(`https://wa.me/556133715937?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <>
      {/* FLOATING WPP */}
      <a href="https://wa.me/556133715937" target="_blank" rel="noreferrer" className="float-wpp" aria-label="WhatsApp" title="Falar no WhatsApp">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>

      {/* MOBILE NAV */}
      <div className={`mobile-nav ${isMobileNavOpen ? 'open' : ''}`} id="mobileNav">
        <button className="close-btn" onClick={() => setIsMobileNavOpen(false)} aria-label="Fechar menu">✕</button>
        <a href="#sobre" onClick={() => setIsMobileNavOpen(false)}>Sobre</a>
        <a href="#estrutura" onClick={() => setIsMobileNavOpen(false)}>Consultório</a>
        <a href="#avaliacoes" onClick={() => setIsMobileNavOpen(false)}>Avaliações</a>
        <a href="#contato" onClick={() => setIsMobileNavOpen(false)}>Contato</a>
        <a href="https://wa.me/556133715937" target="_blank" rel="noreferrer" style={{ color: '#25d366' }}>WhatsApp</a>
      </div>

      {/* HEADER */}
      <header id="mainHeader" className={isScrolled ? 'scrolled' : ''}>
        <div className="logo-wrap">
          <img src="logo_branca-Bpiqy0Sz.svg" alt="Dr. Yuri Cardoso – Ortopedia e Traumatologia" />
        </div>
        <nav>
          <a href="#sobre">Sobre</a>
          <a href="#estrutura">Consultório</a>
          <a href="#avaliacoes">Avaliações</a>
          <a href="#contato">Contato</a>
        </nav>
        <div className="header-ctas">
          <a href="https://wa.me/556133715937" target="_blank" rel="noreferrer" className="btn-ghost">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WhatsApp
          </a>
          <a href="https://wa.me/556133715937" target="_blank" rel="noreferrer" className="btn-primary">Agendar Consulta</a>
        </div>
        <div className="hamburger" id="hamburger" onClick={() => setIsMobileNavOpen(true)} aria-label="Abrir menu">
          <span></span><span></span><span></span>
        </div>
      </header>

      {/* HERO */}
      <section id="hero">
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-badge">Ortopedista em Brasília • CRM DF</div>
          <h1 className="hero-title">
            Especialista em<br />
            <em>Ombro e Cotovelo</em><br />
            em Brasília
          </h1>
          <p className="hero-sub">
            Atendimento ortopédico de alto padrão em Ceilândia. Diagnósticos precisos, tratamentos personalizados e acompanhamento dedicado para cada paciente.
          </p>
          <div className="hero-ctas">
            <a href="https://wa.me/556133715937" target="_blank" rel="noreferrer" className="btn-hero-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Agendar via WhatsApp
            </a>
            <a href="tel:+556133715937" className="btn-hero-ghost">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.85a16 16 0 006.29 6.29l1.22-1.22a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
              (61) 3371-5937
            </a>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-num">5,0</div>
            <div className="stat-label">Nota Google</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">★★★★★</div>
            <div className="stat-label">Avaliação Máxima</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">BSB</div>
            <div className="stat-label">Brasília · DF</div>
          </div>
        </div>
        <div className="scroll-indicator">Role para baixo</div>
      </section>

      {/* SOBRE */}
      <section id="sobre">
        <div className="container">
          <div className="sobre-grid">
            <div className="sobre-text">
              <div className="section-label reveal">Conheça o especialista</div>
              <h2 className="section-title reveal delay-1">
                Ortopedia com <em>propósito</em><br />e excelência
              </h2>
              <div className="sobre-quote reveal delay-2">
                <p>"Ser médico vai além da ciência — é tocar vidas, oferecer acolhimento e compreensão."</p>
              </div>
              <p className="sobre-p reveal delay-2">
                Com trajetória profissional dedicada, o Dr. Yuri Cardoso é apaixonado pela ortopedia, com especialização em <strong>ombro e cotovelo</strong>. Encontrar a solução certa para cada paciente é a sua maior motivação.
              </p>
              <p className="sobre-p reveal delay-3">
                Seu compromisso é proporcionar uma experiência única, trilhando juntos o caminho para o bem-estar. Atendimento esclarecedor, humano e de alto padrão em Brasília.
              </p>
              <div className="especialidades reveal delay-4">
                <span className="esp-tag">Ortopedia Geral</span>
                <span className="esp-tag">Ombro</span>
                <span className="esp-tag">Cotovelo</span>
                <span className="esp-tag">Traumatologia</span>
                <span className="esp-tag">Lesões Esportivas</span>
              </div>
            </div>
            <div className="sobre-visual reveal-right">
              <div className="sobre-accent"></div>
              <div className="sobre-img-frame">
                <img src="dryuri-0Sik1xhY.png" alt="Dr. Yuri Cardoso – Ortopedista" />
              </div>
              <div className="sobre-badge-float">
                <div className="num">5,0</div>
                <div className="txt">⭐ Google Reviews</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section id="diferenciais">
        <div className="container">
          <div className="diferenciais-header">
            <div className="section-label reveal">Por que escolher</div>
            <h2 className="section-title reveal delay-1">Atendimento que <em>transforma</em></h2>
          </div>
          <div className="diff-grid">
            <div className="diff-card reveal delay-1">
              <div className="diff-icon">🎯</div>
              <h3>Especialização Focada</h3>
              <p>Expertise avançada em ombro e cotovelo, com diagnósticos precisos e protocolos de tratamento de alto nível.</p>
            </div>
            <div className="diff-card reveal delay-2">
              <div className="diff-icon">🤝</div>
              <h3>Atendimento Humanizado</h3>
              <p>Cada consulta é conduzida com escuta ativa, respeito e dedicação total ao bem-estar do paciente.</p>
            </div>
            <div className="diff-card reveal delay-3">
              <div className="diff-icon">🏆</div>
              <h3>Excelência Comprovada</h3>
              <p>Nota máxima 5,0 no Google com avaliações que refletem qualidade, clareza e profissionalismo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ESTRUTURA */}
      <section id="estrutura">
        <div className="container">
          <div className="estrutura-header">
            <div>
              <div className="section-label reveal">Ambiente premium</div>
              <h2 className="section-title reveal delay-1">Nosso <em>Consultório</em></h2>
            </div>
            <p className="reveal delay-2" style={{ maxWidth: '340px', color: 'var(--gray-600)', lineHeight: 1.7, fontSize: '0.92rem' }}>
              Estrutura moderna e acolhedora para que você se sinta confortável e seguro durante seu atendimento.
            </p>
          </div>
          <div className="gallery-grid">
            <div className="gallery-item reveal delay-1">
              <img src="Screenshot_20260407-142318.jpg" alt="Recepção do consultório Dr. Yuri Cardoso" />
              <div className="gallery-overlay"><span>Recepção</span></div>
            </div>
            <div className="gallery-item reveal delay-2">
              <img src="Screenshot_20260407-142320.jpg" alt="Sala de espera" />
              <div className="gallery-overlay"><span>Sala de Espera</span></div>
            </div>
            <div className="gallery-item reveal delay-2">
              <img src="Screenshot_20260407-142331.jpg" alt="Consultório médico" />
              <div className="gallery-overlay"><span>Consultório</span></div>
            </div>
            <div className="gallery-item reveal delay-3">
              <img src="Screenshot_20260407-142334.jpg" alt="Sala de atendimento" />
              <div className="gallery-overlay"><span>Sala de Atendimento</span></div>
            </div>
            <div className="gallery-item reveal delay-4">
              <img src="Screenshot_20260407-142228.jpg" alt="Estrutura clínica" />
              <div className="gallery-overlay"><span>Estrutura</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* AVALIAÇÕES */}
      <section id="avaliacoes">
        <div className="container">
          <div className="avaliacoes-header">
            <div className="section-label reveal">Google Reviews</div>
            <div className="score-display reveal delay-1">
              <div className="score-num">5,0</div>
              <div className="score-right">
                <div className="stars">★★★★★</div>
                <div className="score-count">Avaliação máxima · Google Maps</div>
              </div>
            </div>
          </div>
          <div className="avaliacoes-grid">
            <div className="avaliacao-card reveal delay-2">
              <div className="avaliacao-stars">★★★★★</div>
              <p className="avaliacao-text">"Excelente profissional!"</p>
              <div className="avaliacao-author">
                <div className="author-avatar">M</div>
                <div>
                  <div className="author-name">Magda Francisca</div>
                  <div className="author-date">Há um mês · Google Maps</div>
                </div>
              </div>
            </div>
            <div className="avaliacao-card reveal delay-3">
              <div className="avaliacao-stars">★★★★★</div>
              <p className="avaliacao-text">"Atendimento esclarecedor e muito profissional! Recomendo a todos."</p>
              <div className="avaliacao-author">
                <div className="author-avatar">C</div>
                <div>
                  <div className="author-name">Charles James Müller</div>
                  <div className="author-date">Há 2 semanas · Google Maps</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato">
        <div className="container">
          <div className="contato-grid">
            <div className="contato-left">
              <div className="section-label reveal">Agende sua consulta</div>
              <h2 className="section-title reveal delay-1">Entre em <em>contato</em></h2>
              <div className="contato-info reveal delay-2">
                <div className="info-item">
                  <div className="info-icon">📍</div>
                  <div>
                    <div className="info-label">Endereço</div>
                    <div className="info-val">Ceilândia Sul QNN 20 LT 18, 20, 22 e 24<br />Ceilândia, Brasília – DF, 72220-215</div>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">📞</div>
                  <div>
                    <div className="info-label">Telefone</div>
                    <div className="info-val">(61) 3371-5937</div>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">🕐</div>
                  <div>
                    <div className="info-label">Horário</div>
                    <div className="info-val">Segunda a Sexta · Até as 18h00</div>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">🌐</div>
                  <div>
                    <div className="info-label">Site</div>
                    <div className="info-val">dryuricardoso.com.br</div>
                  </div>
                </div>
              </div>
              <div className="contato-btns reveal delay-3">
                <a href="https://wa.me/556133715937" target="_blank" rel="noreferrer" className="btn-wpp btn-wpp-green">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Chamar no WhatsApp
                </a>
                <a href="tel:+556133715937" className="btn-wpp btn-wpp-call">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.85a16 16 0 006.29 6.29l1.22-1.22a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                  Ligar Agora
                </a>
              </div>
            </div>
            <div className="contato-right reveal-right delay-2">
              <h3>Solicitar Agendamento</h3>
              <div className="form-group">
                <label>Nome Completo</label>
                <input type="text" placeholder="Seu nome" value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} />
              </div>
              <div className="form-group">
                <label>WhatsApp / Telefone</label>
                <input type="tel" placeholder="(61) 99999-9999" value={formData.tel} onChange={e => setFormData({...formData, tel: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Especialidade</label>
                <select value={formData.sel} onChange={e => setFormData({...formData, sel: e.target.value})}>
                  <option value="">Selecione o motivo</option>
                  <option>Ombro</option>
                  <option>Cotovelo</option>
                  <option>Ortopedia Geral</option>
                  <option>Lesão Esportiva</option>
                  <option>Outro</option>
                </select>
              </div>
              <div className="form-group">
                <label>Mensagem (opcional)</label>
                <textarea placeholder="Descreva brevemente seu caso..." value={formData.msg} onChange={e => setFormData({...formData, msg: e.target.value})}></textarea>
              </div>
              <button className="btn-form" onClick={submitForm}>Solicitar Agendamento →</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section id="cta">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="cta-eyebrow reveal">Não adie sua saúde</p>
          <h2 className="cta-title reveal delay-1">
            Agende sua consulta<br />
            <em>hoje mesmo</em>
          </h2>
          <p className="cta-sub reveal delay-2">
            Diagnóstico preciso, tratamento personalizado e cuidado que vai além da medicina. Sua recuperação começa com uma consulta.
          </p>
          <div className="cta-btns reveal delay-3">
            <a href="https://wa.me/556133715937" target="_blank" rel="noreferrer" className="btn-cta-main">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Agendar via WhatsApp
            </a>
            <a href="tel:+556133715937" className="btn-hero-ghost" style={{ padding: '17px 44px' }}>
              Ligar Agora
            </a>
          </div>
          <div className="cta-trust reveal delay-4">
            <div className="trust-item"><span className="icon">★</span> Nota 5,0 no Google</div>
            <div className="trust-item"><span className="icon">✓</span> Atendimento humanizado</div>
            <div className="trust-item"><span className="icon">📍</span> Ceilândia, Brasília – DF</div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <img src="logo_branca-Bpiqy0Sz.svg" alt="Dr. Yuri Cardoso" />
        <span className="footer-copy">© 2026 Dr. Yuri Cardoso · Ortopedia e Traumatologia</span>
        <a href="https://dryuricardoso.com.br" target="_blank" rel="noreferrer" className="footer-link">dryuricardoso.com.br</a>
      </footer>
    </>
  );
}
