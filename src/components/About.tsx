import React from 'react'

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-agro-dark mb-6">
              О компании
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                <strong className="text-agro-dark">АгроТехСервис</strong> — это команда специалистов, которые понимают специфику сельскохозяйственных работ 
                и знают, как важна надёжность техники в сезон.
              </p>
              <p>
                Мы работаем как с фермерами-частниками, так и с крупными агрохолдингами, предлагая индивидуальный подход к каждому клиенту. 
                Помогаем подобрать оптимальные решения под конкретную технику, площадь обработки и бюджет.
              </p>
              <p>
                Наша миссия — сделать точное земледелие доступным для всех сельхозпроизводителей и обеспечить бесперебойную работу 
                опрыскивательной техники на полях наших клиентов.
              </p>
            </div>

            {/* Facts */}
            <div className="mt-8 space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-agro-green rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-agro-dark">Многолетний опыт</h4>
                  <p className="text-gray-600 text-sm">
                    Опыт в ремонте опрыскивателей и работе с оборудованием точного земледелия. 
                    Наши специалисты прошли обучение у производителей техники.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-agro-green rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-agro-dark">Мобильный сервис</h4>
                  <p className="text-gray-600 text-sm">
                    Выезд в хозяйства по всем регионам присутствия. Ремонт на месте или эвакуация техники в сервисный центр.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-agro-green rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-agro-dark">Складская программа</h4>
                  <p className="text-gray-600 text-sm">
                    Собственный склад основных запчастей для быстрого реагирования на заявки клиентов. 
                    Постоянное наличие расходных материалов.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="bg-gradient-to-br from-agro-dark to-agro-dark-hover rounded-2xl p-8 lg:p-12 shadow-2xl">
              <div className="space-y-8">
                {/* Stats */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-4xl lg:text-5xl font-bold text-agro-green mb-2">8+</div>
                    <div className="text-agro-green-light text-sm">регионов работы</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl lg:text-5xl font-bold text-agro-green mb-2">24/7</div>
                    <div className="text-agro-green-light text-sm">техподдержка</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl lg:text-5xl font-bold text-agro-green mb-2">100%</div>
                    <div className="text-agro-green-light text-sm">гарантия качества</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl lg:text-5xl font-bold text-agro-green mb-2">500+</div>
                    <div className="text-agro-green-light text-sm">довольных клиентов</div>
                  </div>
                </div>

                {/* Quote */}
                <div className="border-l-4 border-agro-green pl-6">
                  <p className="text-white text-lg italic mb-3">
                    "Наша цель — не просто продать оборудование, а сделать так, чтобы оно действительно работало 
                    и приносило пользу вашему хозяйству."
                  </p>
                  <p className="text-agro-green-light font-semibold">Команда АгроТехСервис</p>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-agro-accent rounded-full opacity-20 blur-2xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-agro-green rounded-full opacity-20 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
