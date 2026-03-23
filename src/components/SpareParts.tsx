import React from 'react'
import { handleAgroTelegramClick } from '../utils/telegram'

interface PartsCategory {
  title: string
  description: string
  icon: React.ReactNode
}

export const SpareParts: React.FC = () => {
  const categories: PartsCategory[] = [
    {
      title: 'Форсунки и распылители',
      description: 'Широкий ассортимент форсунок различных типов: инжекторные, щелевые, дефлекторные. Оригинальные и аналоги.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
    },
    {
      title: 'Насосы и гидравлика',
      description: 'Поршневые и мембранные насосы, гидромоторы, клапаны регулировки давления, манометры.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
    {
      title: 'Фильтры и арматура',
      description: 'Всасывающие, напорные и секционные фильтры. Краны, штуцеры, быстросъёмные соединения.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
      ),
    },
    {
      title: 'Шланги и соединения',
      description: 'Напорные и всасывающие рукава, быстроразъёмные муфты, хомуты, переходники.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
      ),
    },
    {
      title: 'Электроника и датчики',
      description: 'Контроллеры управления, датчики уровня и давления, мониторы, проводка и разъёмы.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
    },
    {
      title: 'Другое оборудование',
      description: 'Защитные сетки для форсунок, уплотнители, ремкомплекты, запчасти для штанг.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
  ]

  return (
    <section id="parts" className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-agro-dark mb-6">
            Запчасти для опрыскивателей
          </h2>
          <p className="text-lg text-gray-700">
            Поставляем оригинальные и качественные аналоги запчастей для опрыскивателей всех популярных марок. 
            В наличии и под заказ: форсунки, клапаны, фильтры, шланги, насосы, элементы штанги, электроника и многое другое.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-2 border-transparent hover:border-agro-green group"
            >
              <div className="w-16 h-16 bg-agro-green/10 rounded-lg flex items-center justify-center mb-4 text-agro-dark group-hover:bg-agro-dark group-hover:text-agro-green transition-colors duration-300">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-agro-dark mb-3">{category.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed text-sm">{category.description}</p>
              <a
                href="https://t.me/+79525780880"
                onClick={handleAgroTelegramClick(`Здравствуйте! Интересует наличие и цена: ${category.title}`)}
                className="inline-flex items-center text-agro-dark font-semibold hover:text-agro-accent transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.53 3.67-.52.36-.99.53-1.42.52-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.24.37-.48 1.02-.73 3.99-1.74 6.65-2.89 7.97-3.45 3.79-1.58 4.58-1.85 5.09-1.86.11 0 .37.03.53.16.14.11.18.26.2.37.01.08.03.29.01.45z"/>
                </svg>
                Уточнить наличие в Telegram
              </a>
            </div>
          ))}
        </div>

        {/* How to Order */}
        <div className="bg-agro-dark rounded-xl p-8 lg:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-6">
              Как заказать запчасти?
            </h3>
            <p className="text-lg text-agro-green-light mb-8">
              Чтобы узнать наличие и цену, отправьте нам фото детали, артикул или модель опрыскивателя в Telegram или позвоните по телефону. 
              Мы быстро подберём нужную запчасть и сообщим стоимость.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://t.me/+79525780880"
                onClick={handleAgroTelegramClick('Здравствуйте! Интересует наличие и цена запчастей для опрыскивателя. Прошу связаться для уточнения деталей.')}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-agro-dark bg-agro-green hover:bg-agro-green-light rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.53 3.67-.52.36-.99.53-1.42.52-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.24.37-.48 1.02-.73 3.99-1.74 6.65-2.89 7.97-3.45 3.79-1.58 4.58-1.85 5.09-1.86.11 0 .37.03.53.16.14.11.18.26.2.37.01.08.03.29.01.45z"/>
                </svg>
                Написать в Telegram
              </a>
              <a
                href="tel:+79525780880"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-agro-accent hover:bg-agro-accent-light rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Позвонить
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
