import React from 'react'
import { handleAgroTelegramClick } from '../utils/telegram'

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-agro-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="/hero-top-image.png"
                alt="АгроТехСервис логотип"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-agro-green-light text-sm leading-relaxed">
              Оборудование для точного земледелия и профессиональный ремонт опрыскивателей в южных регионах России.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-agro-green">Навигация</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#hero" className="text-agro-green-light hover:text-agro-green transition-colors">
                  Главная
                </a>
              </li>
              <li>
                <a href="#equipment" className="text-agro-green-light hover:text-agro-green transition-colors">
                  Оборудование
                </a>
              </li>
              <li>
                <a href="#repair" className="text-agro-green-light hover:text-agro-green transition-colors">
                  Ремонт опрыскивателей
                </a>
              </li>
              <li>
                <a href="#parts" className="text-agro-green-light hover:text-agro-green transition-colors">
                  Запчасти
                </a>
              </li>
              <li>
                <a href="#about" className="text-agro-green-light hover:text-agro-green transition-colors">
                  О нас
                </a>
              </li>
              <li>
                <a href="#contacts" className="text-agro-green-light hover:text-agro-green transition-colors">
                  Контакты
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-agro-green">Услуги</h4>
            <ul className="space-y-2 text-sm text-agro-green-light">
              <li>Системы параллельного вождения</li>
              <li>Автопилоты для техники</li>
              <li>Системы контроля внесения</li>
              <li>Ремонт опрыскивателей</li>
              <li>Запчасти в наличии</li>
              <li>Выезд специалистов</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-agro-green">Контакты</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-agro-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+79525780880" className="text-agro-green-light hover:text-agro-green transition-colors">
                  +7 (952) 578-08-80
                </a>
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-agro-green" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.53 3.67-.52.36-.99.53-1.42.52-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.24.37-.48 1.02-.73 3.99-1.74 6.65-2.89 7.97-3.45 3.79-1.58 4.58-1.85 5.09-1.86.11 0 .37.03.53.16.14.11.18.26.2.37.01.08.03.29.01.45z"/>
                </svg>
                <a
                  href="https://t.me/+79525780880"
                  onClick={handleAgroTelegramClick()}
                  className="text-agro-green-light hover:text-agro-green transition-colors"
                >
                  +7 (952) 578-08-80
                </a>
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-agro-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:yagro61@mail.ru" className="text-agro-green-light hover:text-agro-green transition-colors">
                  yagro61@mail.ru
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex space-x-3 mt-6">
              <a
                href="https://t.me/+79525780880"
                onClick={handleAgroTelegramClick()}
                className="w-10 h-10 bg-agro-green/20 rounded-lg flex items-center justify-center hover:bg-agro-green hover:text-agro-dark transition-colors"
                aria-label="Написать в Telegram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.53 3.67-.52.36-.99.53-1.42.52-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.24.37-.48 1.02-.73 3.99-1.74 6.65-2.89 7.97-3.45 3.79-1.58 4.58-1.85 5.09-1.86.11 0 .37.03.53.16.14.11.18.26.2.37.01.08.03.29.01.45z"/>
                </svg>
              </a>
              <a
                href="https://wa.me/79525780880"
                className="w-10 h-10 bg-agro-green/20 rounded-lg flex items-center justify-center hover:bg-agro-green hover:text-agro-dark transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-agro-green/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-agro-green-light">
            <p>&copy; {currentYear} АгроТехСервис. Все права защищены.</p>
            <p className="mt-2 md:mt-0">
              Официальный дилер <span className="text-agro-green font-semibold">Agroglobal</span> и{' '}
              <span className="text-agro-green font-semibold">NAVMOPO</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
