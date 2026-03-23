import React from 'react'
import { handleAgroTelegramClick } from '../utils/telegram'

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-16 lg:pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Hero Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/sprayer-hero.webp')`,
            backgroundPosition: 'right center',
          }}
        ></div>
        
        {/* Gradient Overlay - dark on left (for text readability), transparent on right (to show sprayer) */}
        <div className="absolute inset-0 bg-gradient-to-r from-agro-dark via-agro-dark/90 to-agro-dark/30"></div>
        
        {/* Additional overlay for mobile - stronger for better text readability */}
        <div className="absolute inset-0 bg-agro-dark/70 lg:bg-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div
          className="relative max-w-3xl min-h-[640px] flex items-center"
        >
          <div className="relative z-10 bg-agro-dark/40 rounded-2xl p-4 sm:p-6 w-full">
            <div className="flex justify-center mb-6">
              <div className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl px-3 sm:px-4 py-3 sm:py-4 w-full flex justify-center">
                <img
                src="/hero-top-image.png"
                  alt="АгроТехСервис логотип"
                  className="w-[90%] sm:w-[70%] max-w-[520px] h-auto object-contain drop-shadow-2xl"
                />
              </div>
            </div>

            {/* Animated Badge */}
            <div className="inline-flex items-center gap-2 bg-agro-green/20 backdrop-blur-sm border border-agro-green/30 rounded-full px-4 py-2 mb-6 animate-fade-in">
              <div className="w-2 h-2 bg-agro-green rounded-full animate-pulse"></div>
              <span className="text-agro-green text-sm font-semibold">Работаем по всему югу России</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 drop-shadow-2xl">
              Оборудование для точного земледелия и профессиональный ремонт опрыскивателей
            </h1>
            <p className="text-lg sm:text-xl text-gray-100 mb-8 leading-relaxed drop-shadow-lg">
              Поставляем и настраиваем системы для точного земледелия. Выполняем профессиональный ремонт и обслуживание опрыскивателей.
              Работаем с фермерами и крупными хозяйствами в южных регионах России. Выезд специалистов, склад запчастей, гарантия качества.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                  href="https://t.me/+79525780880"
                  onClick={handleAgroTelegramClick('Здравствуйте! Интересуют ваши услуги по оборудованию для точного земледелия и ремонту опрыскивателей.')}
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-agro-accent hover:bg-agro-accent-light rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.53 3.67-.52.36-.99.53-1.42.52-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.24.37-.48 1.02-.73 3.99-1.74 6.65-2.89 7.97-3.45 3.79-1.58 4.58-1.85 5.09-1.86.11 0 .37.03.53.16.14.11.18.26.2.37.01.08.03.29.01.45z"/>
                </svg>
                Написать в Telegram
              </a>
              <a
                href="tel:+79525780880"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-agro-dark bg-white hover:bg-gray-50 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Позвонить
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
                <div className="text-3xl font-bold text-agro-green mb-1">5+</div>
                <div className="text-white/80 text-sm">Лет опыта</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
                <div className="text-3xl font-bold text-agro-green mb-1">200+</div>
                <div className="text-white/80 text-sm">Клиентов</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
              <div className="text-3xl font-bold text-agro-green mb-1">28</div>
                <div className="text-white/80 text-sm">Регионов</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
                <div className="text-3xl font-bold text-agro-green mb-1">24/7</div>
                <div className="text-white/80 text-sm">Поддержка</div>
              </div>
            </div>

            {/* Regions */}
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-agro-green/30">
              <p className="text-agro-green font-semibold mb-2 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Работаем в регионах:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-white/90 text-sm leading-relaxed">
                <li>Астраханская область</li>
                <li>Белгородская область</li>
                <li>Брянская область</li>
                <li>Волгоградская область</li>
                <li>Воронежская область</li>
                <li>Донецкая Народная Республика</li>
                <li>Краснодарский край</li>
                <li>Курская область</li>
                <li>Липецкая область</li>
                <li>Луганская Народная Республика</li>
                <li>Оренбургская область</li>
                <li>Орловская область</li>
                <li>Пензенская область</li>
                <li>Республика Адыгея</li>
                <li>Республика Башкортостан</li>
                <li>Республика Дагестан</li>
                <li>Республика Кабардино-Балкария</li>
                <li>Республика Калмыкия</li>
                <li>Республика Карачаево-Черкесия</li>
                <li>Республика Крым</li>
                <li>Республика Северная Осетия - Алания</li>
                <li>Ростовская область</li>
                <li>Рязанская область</li>
                <li>Самарская область</li>
                <li>Саратовская область</li>
                <li>Ставропольский край</li>
                <li>Тамбовская область</li>
                <li>Тульская область</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <a href="#equipment" className="flex flex-col items-center text-agro-green-light hover:text-agro-green transition-colors">
          <span className="text-sm font-medium mb-2">Листайте вниз</span>
          <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>
    </section>
  )
}
