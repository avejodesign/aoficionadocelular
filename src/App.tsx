import './index.css';

// Importação das Imagens e Vídeos
import logo from './assets/logo.svg';
import videoHero from './assets/video-hero.mp4';
import workIcon from './assets/work-icon.png';
import supportIcon from './assets/support-icon.png';
import priceIcon from './assets/price-icon.png';
import smartphoneImg from './assets/smartphone.png';
import tabletImg from './assets/tablet.png';
import smartwatchesImg from './assets/smartwatches.png';
import appleSamsungLogo from './assets/apple-samsung.svg';
import aboutThumb from './assets/about-thumb-moder-1.jpg.png';

import localIcon from './assets/local.png';
import telephoneIcon from './assets/telephone.png';
import emailIcon from './assets/e-mail.png';
import logoPng from './assets/logo.png';
import Depoimentos from './components/Depoimentos';

const App = () => {
  return (
    <>
      <div className="header-wrapper" id="home">
          <header>
              <div className="logo"><img src={logo} alt="Logo"/></div>
              <nav>
                  <ul>
                      <li><a href="#home">Home</a></li>
                      <li><a href="#sobre">Sobre Nós</a></li>
                      <li><a href="#google">Avaliações</a></li>
                      <li><a href="#contato">Contato</a></li>
                      <li><a href="#local">Local</a></li>
                  </ul>
              </nav>
              <a href="#contato" className="btn-servico">Faça seu orçamento </a>
          </header>
      </div>  

        {/* Botão Flutuante do WhatsApp */}
        <a
        href="https://wa.me/5512982868793?text=Olá!%20Gostaria%20de%20um%20orçamento%20para%20meu%20aparelho."
        target="_blank"
        rel="noopener noreferrer"
        style={{
            position: 'fixed',
            width: '80px',
            height: '80px',
            bottom: '20px',
            right: '20px',
            backgroundColor: '#25d366',
            color: '#FFF',
            borderRadius: '50px',
            textAlign: 'center',
            fontSize: '30px',
            boxShadow: '2px 2px 10px rgba(0,0,0,0.2)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textDecoration: 'none',
            transition: 'transform 0.3s ease'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
        {/* Ícone simples usando SVG para não precisar de biblioteca externa */}
        <svg width="35" height="35" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        </a>

      <section className="hero">
          <video src={videoHero} autoPlay muted loop></video>
          <div className="container-1200">
              <div className="hero-text">
                  <h1>A tela do seu celular<br/>está quebrada?</h1>
                  <p>Sabemos como é frustrante lidar com a tela quebrada do celular. Nossa equipe de especialistas oferece serviços rápidos, de alta qualidade e com garantia.</p>
                  <a href="#contato" className="btn-servico">Faça seu orçamento </a>
              </div>
          </div>
      </section>

      <div className="cards-wrapper">
          <div className="container-1200">
              <div className="cards-container">
                  <div className="card-hero">
                      <img src={workIcon} alt=""/>
                      <h3>Profissionais Experientes</h3>
                      <p>Técnicos altamente qualificados garantindo um serviço de assistência técnica eficiente.</p>
                  </div>
                  <div className="card-hero">
                      <img src={supportIcon} alt="" />
                      <h3>Suporte 24/7</h3>
                      <p>Estamos disponíveis a qualquer hora para resolver seus problemas técnicos sem demora.</p>
                  </div>
                  <div className="card-hero">
                      <img src={priceIcon} alt=""/>
                      <h3>Preços Acessíveis</h3>
                      <p>Serviços de excelência com o melhor custo-benefício do mercado para você.</p>
                  </div>
              </div>
          </div>
      </div>

      <section className="servicos-section" >
          <div className="servicos-header">
              <span>Serviços rápidos e eficientes</span>
              <h2>Assistência Técnica Especializada<br/>para as melhores marcas</h2>
          </div>

          <div className="servicos-grid">
              <div className="servico-item">
                  <img src={smartphoneImg} className="servico-img" alt="Smartphones"/>
                  <div className="servico-card-info">
                      <div className="marca-tag"> <img src={appleSamsungLogo} alt=""/></div>
                      <h3>Smartphones</h3>
                      <p>Se o seu Smartphone Samsung ou Apple apresenta defeitos, estamos aqui para solucionar.</p>
                      <a href="#contato" className="btn-servico">Faça seu orçamento </a>
                  </div>
              </div>

              <div className="servico-item">
                  <img src={tabletImg} className="servico-img" alt="Tablets" />
                  <div className="servico-card-info">
                      <div className="marca-tag"> <img src={appleSamsungLogo} alt=""/></div>
                      <h3>Tablet</h3>
                      <p>Se o seu Tablet Samsung ou Apple apresenta defeitos, estamos aqui para solucionar.</p>
                      <a href="#contato" className="btn-servico">Faça seu orçamento </a>
                  </div>
              </div>

              <div className="servico-item">
                  <img src={smartwatchesImg} className="servico-img" alt="Smartwatches" />
                  <div className="servico-card-info">
                      <div className="marca-tag"> <img src={appleSamsungLogo} alt=""/></div>
                      <h3>Smartwatches</h3>
                      <p>Se o seu Smartwatch Samsung ou Apple apresenta defeitos, estamos aqui para solucionar.</p>
                      <a href="#contato" className="btn-servico">Faça seu orçamento </a>
                  </div>
              </div>
          </div>
      </section>

      <section className="sobre-section" id="sobre">
          <div className="sobre-container">
              <div className="sobre-content">
                  <span className="sub-titulo">Sobre Nós</span>
                  <h2>Conheça um pouco sobre nossa Empresa</h2>
                  <p className="descricao-geral">
                      Com anos de experiência no mercado, nossa equipe de técnicos qualificados está pronta para resolver qualquer problema, garantindo que seus aparelhos voltem a funcionar como novos.
                  </p>

                  <div className="item-beneficio">
                      <h3><span>✓</span> Experiência Comprovada</h3>
                      <p>Utilizamos equipamentos de última geração e seguimos procedimentos rigorosos para garantir que cada reparo seja realizado com precisão e eficiência.</p>
                  </div>

                  <div className="item-beneficio">
                      <h3><span>✓</span> Atendimento Humanizado</h3>
                      <p>Entendemos que lidar com problemas em seus dispositivos móveis pode ser estressante, por isso, tratamos cada cliente com empatia e respeito.</p>
                  </div>
              </div>

              <div className="sobre-visual">
                  <div className="shape-laranja"></div>
                  <div className="foto-circular-container">
                      <img src={aboutThumb} alt="Fachada da Loja" className="foto-loja" />
                      <div className="play-button">
                          <div className="play-icon"></div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

    <Depoimentos />

    <section className="estatisticas-section">
        <div className="estatisticas-container">
            <div className="estatisticas-text">
                <span className="tag-fina">CONFIANÇA E RESPONSABILIDADE</span>
                <h2>Referência em Assistência Técnica com anos de Experiência e Confiança</h2>
                <p>Com muitos anos de experiência no mercado, Nós nos orgulhamos de ter conquistado a satisfação de inúmeros clientes e reparado uma vasta gama de dispositivos.</p>
                <a href="#contato" className="btn-servico" style={{ "marginTop": "20px"}}>Faça seu orçamento </a>
            </div>

            <div className="estatisticas-grid-wrapper">
                <div className="pontos-decorativos"></div>
                
                <div className="grid-numeros">
                    <div className="numero-card">
                        <span className="grande-num">251</span>
                        <span className="label-num">Clientes satisfeitos</span>
                    </div>
                    <div className="numero-card">
                        <span className="grande-num">564</span>
                        <span className="label-num">Dispositivos reparados</span>
                    </div>
                    <div className="numero-card">
                        <span className="grande-num">4</span>
                        <span className="label-num">Anos no mercado</span>
                    </div>
                    <div className="numero-card">
                        <span className="grande-num">107</span>
                        <span className="label-num">Postagem nas mídias</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <section className="contato-section" id="contato">
        <div className="contato-container">
            <div className="contato-info">
                <span className="tag-laranja">ENTRE EM CONTATO AGORA MESMO</span>
                <h2>O Reparo do Seu Celular Começa Aqui</h2>
                
                <div className="info-item">
                    <div className="icon-box"><img src={localIcon} alt=""/></div>
                    <div>
                        <h3>Localização</h3>
                        <p>CAv. Orlando Alves Souza, 130 - Perequê Mirim, Caraguatatuba - SP</p>
                    </div>
                </div>

                <div className="info-item">
                    <div className="icon-box"><img src={telephoneIcon} alt=""/></div>
                    <div>
                        <h3>Telefone</h3>
                        <p>(12) 98286-8793</p>
                    </div>
                </div>

                <div className="info-item">
                    <div className="icon-box"><img src={emailIcon} alt=""/></div>
                    <div>
                        <h3>Nosso E-mail</h3>
                        <p>ofdoseucelular@gmail.com</p>
                    </div>
                </div>
            </div>

            <div className="contato-form">
                <h3>Faça seu orçamento</h3>
                <p>Preencha os campos abaixo e entraremos em contato com você o mais rápido possível!</p>
                <form>
                    <input type="text" placeholder="Nome" required />
                    <input type="email" placeholder="E-mail" required />
                    <input type="tel" placeholder="Telefone" required />
                    <textarea placeholder="Como podemos ajudar?" rows={4}></textarea>
                    <button type="submit" className="btn-enviar">Enviar Mensagem</button>
                </form>
            </div>
        </div>
    </section>

    <div className="mapa-container" id="local">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.89601142547!2d-45.43889562390977!3d-23.715407267271125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94d29d3bd44abaa1%3A0x5082bcdacba6a2d4!2sA%20Oficina%20do%20Seu%20Celular!5e0!3m2!1spt-BR!2sbr!4v1770161889505!5m2!1spt-BR!2sbr" width="100%" height="450" style={{"border": "0"}} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
    </div>

    <footer className="main-footer">
        <div className="footer-content">
            <div className="footer-brand">
                <img src={logoPng} alt="Logo" className="footer-logo" />
                <p>A melhor assistência técnica para seu Celular em Caraguatatuba!</p>
                <a href="#contato" className="btn-contato-footer">Entre em contato </a>
            </div>
            
            <div className="footer-links">
                <h4>Links rápidos</h4>
                <ul>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">Sobre nós</a></li>
                    <li><a href="#google">Avaliações</a></li>
                    <li><a href="#contato">Contato</a></li>
                </ul>
            </div>

            <div className="footer-links">
                <h4>Outros</h4>
                <ul>
                    <li><a href="#">Políticas</a></li>
                    <li><a href="#">Privacidade</a></li>
                    <li><a href="#">Cookie</a></li>
                </ul>
            </div>

            <div className="footer-contact">
                <h4>Contato</h4>
                <p>(12) 98286-8793</p>
                <p>ofdoseucelular@gmail.com</p>
                <p>CAv. Orlando Alves Souza, 130 - Perequê Mirim, Caraguatatuba - SP</p>
            </div>
        </div>
        <div className="footer-bottom">
            <p>© 2024 aOficinadoseuCelular. Todos os direitos reservados</p>
        </div>
    </footer>
  </>
  );
};

export default App;