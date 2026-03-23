import React from 'react'

interface EquipmentCard {
  title: string
  description: string
  icon: React.ReactNode
}

export const Equipment: React.FC = () => {
  const equipmentCards: EquipmentCard[] = [
    {
      title: 'Системы параллельного вождения',
      description: 'Исключают перекрытия и пропуски при обработке полей. Снижают расход топлива до 20% и уменьшают усталость механизатора.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      ),
    },
    {
      title: 'Автопилот для тракторов и самоходной техники',
      description: 'Автоматическое управление техникой с точностью до 2.5 см. Работа в любое время суток, повышение производительности на 15-25%.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: 'Системы контроля нормы внесения',
      description: 'Точное дозирование удобрений и средств защиты растений. Экономия до 15% на материалах, повышение эффективности обработки.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      title: 'GPS-антенны и приёмники',
      description: 'Высокоточные системы позиционирования с поправкой RTK. Надёжный сигнал в любых условиях работы.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="equipment" className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-agro-dark mb-6">
            Оборудование для точного земледелия
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            Точное земледелие — это современный подход к управлению полями с использованием GPS-технологий и автоматизации. 
            Позволяет снизить затраты на ГСМ, удобрения и СЗР до 20-30%, устранить перекрытия и пропуски при обработке, 
            повысить урожайность и качество продукции.
          </p>
          <div className="inline-block bg-agro-dark text-white px-6 py-3 rounded-lg">
            <p className="font-semibold">
              Официальный дилер{' '}
              <span className="text-agro-green">Agroglobal</span> и{' '}
              <span className="text-agro-green">NAVMOPO</span>
            </p>
            <p className="text-sm text-agro-green-light mt-1">в южных регионах России</p>
          </div>
        </div>

        {/* Equipment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {equipmentCards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 group"
            >
              <div className="w-16 h-16 bg-agro-green/10 rounded-lg flex items-center justify-center mb-4 text-agro-dark group-hover:bg-agro-dark group-hover:text-agro-green transition-colors duration-300">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-agro-dark mb-3">{card.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{card.description}</p>
              <a
                href="https://docs.google.com/document/d/1Zcx-WXtpdafHBJfVLJYXGNNn5WtjK1CRFanFFBctM5w/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-agro-dark font-semibold hover:text-agro-accent transition-colors"
              >
                Узнать подробности
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* Bottom info */}
        <div className="bg-agro-dark rounded-xl p-8 text-center">
          <p className="text-lg text-white leading-relaxed">
            Подбираем решения под любую технику и задачу. Выезжаем на хозяйство для монтажа и настройки. 
            Обучаем механизаторов работе с системой. Предоставляем гарантию и техподдержку.
          </p>
        </div>
      </div>
    </section>
  )
}
