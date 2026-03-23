import React from 'react'
import { handleAgroTelegramClick } from '../utils/telegram'

interface Advantage {
  title: string
  description: string
  icon: React.ReactNode
}

export const SprayerRepair: React.FC = () => {
  const advantages: Advantage[] = [
    {
      title: 'Выезд в хозяйство',
      description: 'Приезжаем к вам для диагностики и ремонта',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: 'Запчасти в наличии',
      description: 'Собственный склад основных запчастей',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
    },
    {
      title: 'Опыт работы',
      description: 'Сотрудничество с крупными хозяйствами',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
    },
    {
      title: 'Гарантия на работы',
      description: 'Качество выполненных работ гарантируем',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="repair" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-agro-dark mb-6">
            Ремонт и обслуживание опрыскивателей
          </h2>
          <p className="text-lg text-gray-700">
            Выполняем весь спектр работ по ремонту и обслуживанию опрыскивателей различных марок. 
            Быстро диагностируем неисправности и восстанавливаем работоспособность техники.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Services List */}
          <div>
            <h3 className="text-2xl font-bold text-agro-dark mb-6">Виды работ:</h3>
            <ul className="space-y-4">
              {[
                {
                  title: 'Диагностика и ремонт штанг, насосов, гидравлики',
                  description: 'Полная диагностика систем, замена изношенных узлов, ремонт гидравлических компонентов',
                },
                {
                  title: 'Промывка и настройка системы',
                  description: 'Профессиональная промывка системы распыления, калибровка форсунок, настройка давления',
                },
                {
                  title: 'Установка и настройка систем точного внесения',
                  description: 'Монтаж систем контроля нормы внесения, GPS-навигации, настройка и обучение персонала',
                },
                {
                  title: 'Выезд специалиста на хозяйство',
                  description: 'Оперативный выезд в любой регион присутствия, ремонт на месте или эвакуация техники',
                },
              ].map((service, index) => (
                <li key={index} className="flex">
                  <div className="flex-shrink-0 w-8 h-8 bg-agro-green/20 rounded-lg flex items-center justify-center mt-1">
                    <svg className="w-5 h-5 text-agro-dark" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-agro-dark mb-1">{service.title}</h4>
                    <p className="text-gray-600 text-sm">{service.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-6 bg-agro-green/10 rounded-lg border-l-4 border-agro-dark">
              <p className="text-agro-dark font-semibold mb-2">Складская программа</p>
              <p className="text-gray-700">
                Поддерживаем складской запас основных запчастей для опрыскивателей популярных марок. 
                Работаем с ведущими производителями запчастей и комплектующих.
              </p>
            </div>
          </div>

          {/* Advantages */}
          <div>
            <h3 className="text-2xl font-bold text-agro-dark mb-6">Наши преимущества:</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {advantages.map((advantage, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-xl p-6 hover:bg-agro-dark hover:text-white transition-colors duration-300 group"
                >
                  <div className="text-agro-dark group-hover:text-agro-green mb-4">
                    {advantage.icon}
                  </div>
                  <h4 className="font-bold text-lg mb-2">{advantage.title}</h4>
                  <p className="text-sm text-gray-600 group-hover:text-agro-green-light">
                    {advantage.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8">
              <a
                href="https://t.me/+79525780880"
                onClick={handleAgroTelegramClick('Здравствуйте! Требуется ремонт опрыскивателя. Прошу связаться для уточнения деталей.')}
                className="w-full inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-agro-accent hover:bg-agro-accent-light rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.53 3.67-.52.36-.99.53-1.42.52-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.24.37-.48 1.02-.73 3.99-1.74 6.65-2.89 7.97-3.45 3.79-1.58 4.58-1.85 5.09-1.86.11 0 .37.03.53.16.14.11.18.26.2.37.01.08.03.29.01.45z"/>
                </svg>
                Оставить заявку на ремонт
              </a>
              <p className="text-center text-sm text-gray-600 mt-3">
                Ответим в течение 15 минут в рабочее время
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
