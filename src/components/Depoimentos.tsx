import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Depoimentos = () => {
  return (
    <section className="depoimentos-section" id="google">
      <div className="container-1200">
        <div className="depoimentos-header">
          <span>Com mais de +600 Avaliações</span>
          <h2>O que dizem os clientes que confiaram e<br />aprovaram nossos serviços</h2>
        </div>

        <div className="slider-wrapper" style={{ position: 'relative' }}>
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1} // Padrão mobile
            navigation={{
              nextEl: '.next',
              prevEl: '.prev',
            }}
            autoplay={{ delay: 5000 }}
            breakpoints={{
              // Quando a tela for >= 768px (Tablet)
              768: { slidesPerView: 2 },
              // Quando a tela for >= 1024px (Desktop) mostrar 3
              1024: { slidesPerView: 3 },
            }}
            className="mySwiper"
          >
            {/* Slide 1 */}
            <SwiperSlide>
              <div className="testimonial-card">
                <div className="quote-icon">“</div>
                <h3>Márcio Rinaldi</h3>
                <div className="stars">★★★★★</div>
                <p>otimo atendimento, valor justo, manutenção bem feita. sem frescura, sem enrolação, prometeram e cumpriram. a Amanda muito educada, a outra moça tb super bacana, simpaticas, e prestativas. sai do Martim de Sá pra ser atendido por essa loja, e valeu a pena a locomoçao. Vou indicar pra outras pessoas, e quando precisar novamente, certeza q ganharam o cliente! Obrigado!</p>
              </div>
            </SwiperSlide>

            {/* Slide 2 */}
            <SwiperSlide>
              <div className="testimonial-card">
                <div className="quote-icon">“</div>
                <h3>Jhamison Carvalho</h3>
                <div className="stars">★★★★★</div>
                <p>O contato começou por whatsapp e foi muito positivo. Um retorno rápido, simpatia e cordialidade em toda a comunicação. Procurei o serviço e tive muitas opções para sanar o problema, desde originais a paralelas com condições de pagamento diversas. Esse primeiro cuidado com o cliente mostra que são profissionais de primeira, nos dando segurança até para indicar o serviço. Gratidão por tudo.</p>
              </div>
            </SwiperSlide>

            {/* Slide 3 */}
            <SwiperSlide>
              <div className="testimonial-card">
                <div className="quote-icon">“</div>
                <h3>Mateus Camargo</h3>
                <div className="stars">★★★★★</div>
                <p>Meu aparelho estava precisando de reparo na tela devido uma queda e como estava passando uns dias de férias em Caraguá, os procurei para efetuar o reparo. Excelente atendimento da Sara, com quem eu falei do início ao fim e excelente mão de obra. Efetuaram a troca da tela do meu aparelho e o serviço ficou impecável. Recomendo fortemente.</p>
              </div>
            </SwiperSlide>


            {/* Slide 1 */}
            <SwiperSlide>
              <div className="testimonial-card">
                <div className="quote-icon">“</div>
                <h3>Gabriela Mortensen</h3>
                <div className="stars">★★★★★</div>
                <p>Boa tarde vim aqui deixar meu feedback Meu aparelho ficou sensacional excelente se eu soubesse tinha levado antes pra arrumar assim não teria tido o prejuízo que tive o serviço ficou maravilhoso.
E o detalhe o atendimento mais que excelente atendente Sara super atenciosa .</p>
              </div>
            </SwiperSlide>

            {/* Slide 1 */}
            <SwiperSlide>
              <div className="testimonial-card">
                <div className="quote-icon">“</div>
                <h3>Cyntia França</h3>
                <div className="stars">★★★★★</div>
                <p>Serviço de confiança, um ótimo atendimento. Além da excelência no serviço a rapidez na entrega dos aparelhos. Sempre que preciso com certeza corro lá.</p>
              </div>
            </SwiperSlide>

            {/* Slide 1 */}
            <SwiperSlide>
              <div className="testimonial-card">
                <div className="quote-icon">“</div>
                <h3>Eliana Nascimento</h3>
                <div className="stars">★★★★★</div>
                <p>A loja fica muito bem localizada. Fui muito bem atendida e meu problema resolvido, com rapidamente. Apreciei a capacidade, a cordialidade e empatia da atendente.Muito obrigada, que outros clientes saiam tão satisfeitos como eu. Sucesso, super recomendo os serviços.</p>
              </div>
            </SwiperSlide>

            {/* Slide 1 */}
            <SwiperSlide>
              <div className="testimonial-card">
                <div className="quote-icon">“</div>
                <h3>Isadora Alves</h3>
                <div className="stars">★★★★★</div>
                <p>Olá, minha experiência com a loja foi a melhor possível, um atendimento impecável no meu ponto de vista, a atendente Sara foi super atenciosa, gostei do serviço da empresa!! Fiquei satisfeita com o conserto do meu celular, o melhor foi que eles tem um motoboy custeado por eles para melhor nós atender nem precisei sair do conforto da minha casa!! Enfim obrigada pelo serviço prestado...</p>
              </div>
            </SwiperSlide>

            {/* Slide 1 */}
            <SwiperSlide>
              <div className="testimonial-card">
                <div className="quote-icon">“</div>
                <h3>Cailani Moreira</h3>
                <div className="stars">★★★★★</div>
                <p>Quero agradecer pelo excelente serviço! Fui muito bem atendida, com atenção e rapidez, e meu celular foi consertado no mesmo dia. Está funcionando perfeitamente, estou usando e está maravilhoso. Atendimento super atencioso e caprichado, recomendo!</p>
              </div>
            </SwiperSlide>

            
          </Swiper>

          {/* Botões de Navegação Customizados */}
          <button className="nav-arrow prev">❮</button>
          <button className="nav-arrow next">❯</button>
        </div>

        <div style={{ marginTop: "40px" }}>
          <a href="#contato" className="btn-servico">Faça seu orçamento ➔</a>
        </div>
      </div>
    </section>
  );
};

export default Depoimentos;