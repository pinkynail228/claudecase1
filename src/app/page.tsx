import Image from "next/image";

import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-[1240px] mx-auto space-y-48">
        {/* Block 0: Hero / Заголовок */}
        <section aria-label="Заголовок кейса" className="pt-12 md:pt-24">
          <div className="mb-8">
            <span className="inline-block px-4 py-2 bg-[#1C1C1C] text-[#9C9C9C] rounded-full text-[14px] font-medium tracking-wide border border-zinc-800">
              Яндекс • Product Design
            </span>
          </div>
          <h1 className="text-[48px] sm:text-[56px] md:text-[64px] font-medium text-white leading-[1.1] tracking-tight mb-8 max-w-4xl">
            EdTech Admin Panel: редизайн процесса создания курсов
          </h1>
          <p className="text-[#9C9C9C] text-[20px] md:text-[24px] leading-relaxed max-w-2xl">
            Как мы упростили архитектуру платформы, отказались от модальных окон и сократили время публикации на 22%.
          </p>
        </section>

        <section aria-label="Понимание задачи">
          <h2 className="text-[32px] font-medium text-white mb-10 tracking-tight">
            Понимание задачи
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Проблема */}
            <div className="bg-[#1C1C1C] rounded-[16px] p-8 relative overflow-hidden flex flex-col justify-between">
              {/* Pink Icon Placeholder */}
              <div className="absolute top-8 right-8 text-[#E22D79]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <h3 className="text-[24px] font-medium text-white mb-6">Проблема</h3>
              <p className="text-[#9C9C9C] text-[16px] leading-[24px]">
                Авторы тратили <span className="text-white font-medium">18 минут</span> на создание курса — и <span className="text-white font-medium">58%</span> возвращались переделывать структуру заново.
              </p>
            </div>

            {/* Card 2: Задача (Диагноз) */}
            <div className="bg-[#1C1C1C] rounded-[16px] p-8 relative overflow-hidden flex flex-col justify-between">
              {/* Purple Icon Placeholder */}
              <div className="absolute top-8 right-8 text-[#A515E9]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                  <path d="M12 9v4" />
                  <path d="M12 17h.01" />
                </svg>
              </div>
              <h3 className="text-[24px] font-medium text-white mb-6">Задача (Диагноз)</h3>
              <p className="text-[#9C9C9C] text-[16px] leading-[24px]">
                Перегруженный первый экран смешивал обязательное и второстепенное — автор терял фокус ещё до того, как напишет первый урок.
              </p>
            </div>

          </div>
        </section>

        {/* Block 2: Критерии успеха */}
        <section aria-label="Критерии успеха">
          <h2 className="text-[32px] font-medium text-white mb-10 tracking-tight">
            Критерии успеха
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 border-t border-zinc-800 pt-16">
            <div>
              <p className="text-[#9C9C9C] text-[16px] mb-4">Среднее время создания</p>
              <div className="flex items-baseline gap-4 mb-2">
                <span className="text-[64px] font-medium text-white tracking-tighter leading-none">18</span>
                <span className="text-[24px] text-gray-500 font-normal">мин</span>
              </div>
              <p className="text-sm text-[#555] uppercase tracking-wider font-semibold mt-2">Baseline</p>
            </div>
            <div>
              <p className="text-[#9C9C9C] text-[16px] mb-4">Публикация в день создания</p>
              <div className="flex items-baseline gap-4 mb-2">
                <span className="text-[64px] font-medium text-white tracking-tighter leading-none">41%</span>
              </div>
              <p className="text-sm text-[#555] uppercase tracking-wider font-semibold mt-2">Baseline</p>
            </div>
            <div className="col-span-1 md:col-span-2 mt-8">
              <p className="text-[#9C9C9C] text-[16px] leading-[24px] max-w-2xl bg-zinc-900/50 p-6 rounded-xl border border-zinc-800">
                <span className="text-white font-medium">Ключевой показатель:</span> автор, который не публикует в первый день, чаще всего не возвращается вообще.
              </p>
            </div>
          </div>
        </section>

        {/* Block 3: Ключевые инсайты */}
        <section aria-label="Ключевые инсайты">
          <div className="mb-10">
            <h2 className="text-[32px] font-medium text-white mb-4 tracking-tight">Ключевые инсайты</h2>
            <p className="text-[#9C9C9C] text-[16px] max-w-2xl">
              Я провёл <span className="text-white">8 интервью</span> и опрос среди администраторов, которые регулярно создают курсы и редактируют структуру.
            </p>
          </div>
          <div className="grid gap-6">
            <div className="bg-[#1C1C1C] rounded-[16px] p-8 md:p-12">
              <div className="flex items-start justify-between mb-8">
                <h3 className="text-[24px] font-medium text-white max-w-2xl leading-snug">
                  <span className="text-[#A515E9] mr-3">#1</span> Модальная логика редактирования создаёт лишние действия и увеличивает время на структурные изменения.
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#262626] rounded-[12px] p-6 text-[#9C9C9C] text-[15px] leading-relaxed relative overflow-hidden">
                  <span className="block text-white font-medium mb-3">4/8</span>
                  «Чтобы изменить порядок уроков, нужно открывать модальное окно — это занимает лишнее время»
                </div>
                <div className="bg-[#262626] rounded-[12px] p-6 text-[#9C9C9C] text-[15px] leading-relaxed relative overflow-hidden">
                  <span className="block text-white font-medium mb-3">5/8</span>
                  «До начала наполнения приходится пройти слишком много шагов»
                </div>
              </div>
            </div>

            <div className="bg-[#1C1C1C] rounded-[16px] p-8 md:p-12">
              <div className="flex items-start justify-between mb-8">
                <h3 className="text-[24px] font-medium text-white max-w-2xl leading-snug">
                  <span className="text-[#A515E9] mr-3">#2</span> Дополнительный уровень иерархии усложняет навигацию и делает сценарий менее предсказуемым.
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#262626] rounded-[12px] p-6 text-[#9C9C9C] text-[15px] leading-relaxed relative overflow-hidden">
                  <span className="block text-white font-medium mb-3">3/8</span>
                  «Я не всегда понимаю, в каком модуле нахожусь — приходится возвращаться и проверять»
                </div>
                <div className="bg-[#262626] rounded-[12px] p-6 text-[#9C9C9C] text-[15px] leading-relaxed relative overflow-hidden">
                  <span className="block text-white font-medium mb-3">4/8</span>
                  «Когда перемещаешь урок между модулями, не всегда понятно, куда он попал»
                </div>
              </div>
            </div>

            <div className="mt-8 border-l-2 border-[#15B6E9] pl-6 py-2">
              <p className="text-white text-[18px] leading-relaxed mb-2">
                Текущий сценарий перегружен структурными операциями и контекстными переключениями.
              </p>
              <p className="text-[#9C9C9C] text-[16px] leading-relaxed">
                Упрощение навигации и сокращение количества действий — ключ к ускорению создания курса и снижению операционной нагрузки.
              </p>
            </div>
          </div>
        </section>

        {/* Block 4: Гипотезы */}
        <section aria-label="Гипотезы">
          <div className="mb-10">
            <h2 className="text-[32px] font-medium text-white mb-4 tracking-tight">Гипотезы</h2>
            <p className="text-[#9C9C9C] text-[16px] max-w-2xl">
              Три проблемы действуют вместе и создают перегруженный сценарий. Каждая гипотеза проверяет одну из них отдельно.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#1C1C1C] rounded-[16px] p-8 border-t-2 border-[#E22D79]">
              <span className="text-[#E22D79] font-medium mb-4 block">#1</span>
              <p className="text-[#9C9C9C] text-[16px] leading-[24px]">
                <span className="text-white">Если</span> перенести редактирование из модальных окон на страницу — <span className="text-white">сократятся</span> контекстные переключения и ускорится работа.
              </p>
            </div>
            <div className="bg-[#1C1C1C] rounded-[16px] p-8 border-t-2 border-[#E22D79]">
              <span className="text-[#E22D79] font-medium mb-4 block">#2</span>
              <p className="text-[#9C9C9C] text-[16px] leading-[24px]">
                <span className="text-white">Если</span> сократить сценарий с 9 до 6 шагов — <span className="text-white">уменьшится</span> время подготовки и вероятность возврата.
              </p>
            </div>
            <div className="bg-[#1C1C1C] rounded-[16px] p-8 border-t-2 border-[#E22D79]">
              <span className="text-[#E22D79] font-medium mb-4 block">#3</span>
              <p className="text-[#9C9C9C] text-[16px] leading-[24px]">
                <span className="text-white">Если</span> сделать урок основной единицей контента — <span className="text-white">структура станет</span> устойчивее при переносах и редактировании.
              </p>
            </div>
          </div>
        </section>

        {/* Block 5: Процесс работы */}
        <section aria-label="Процесс работы">
          <div className="mb-10">
            <h2 className="text-[32px] font-medium text-white mb-4 tracking-tight">Процесс работы</h2>
            <p className="text-[#9C9C9C] text-[16px] max-w-2xl">
              На каждом этапе итерации я проверял решения через коридорное тестирование с администраторами.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-16">
            <div>
              <span className="inline-block px-3 py-1 bg-[#1C1C1C] text-[#15B6E9] rounded-[6px] text-sm font-medium mb-6">Погружение</span>
              <ul className="space-y-4 text-[#9C9C9C] text-[15px]">
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Обсудил проблему с продуктовой командой</li>
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Разобрал текущий сценарий создания курса</li>
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Изучил обращения и частые вопросы</li>
              </ul>
            </div>
            <div>
              <span className="inline-block px-3 py-1 bg-[#1C1C1C] text-[#15B6E9] rounded-[6px] text-sm font-medium mb-6">Исследование</span>
              <ul className="space-y-4 text-[#9C9C9C] text-[15px]">
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Провёл опрос среди администраторов</li>
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Выявил повторяющиеся паттерны боли</li>
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Разобрал текущий task flow</li>
              </ul>
            </div>
            <div>
              <span className="inline-block px-3 py-1 bg-[#1C1C1C] text-[#A515E9] rounded-[6px] text-sm font-medium mb-6">Гипотезы</span>
              <ul className="space-y-4 text-[#9C9C9C] text-[15px]">
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Сократить количество шагов в сценарии</li>
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Убрать модальные окна из ключевых операций</li>
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Упростить структуру редактирования</li>
              </ul>
            </div>
            <div>
              <span className="inline-block px-3 py-1 bg-[#1C1C1C] text-[#E22D79] rounded-[6px] text-sm font-medium mb-6">Прототипы</span>
              <ul className="space-y-4 text-[#9C9C9C] text-[15px]">
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Составил AS IS и TO BE task flow</li>
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Создал обновлённую логику редактирования</li>
              </ul>
            </div>
            <div>
              <span className="inline-block px-3 py-1 bg-[#1C1C1C] text-[#E22D79] rounded-[6px] text-sm font-medium mb-6">Валидация</span>
              <ul className="space-y-4 text-[#9C9C9C] text-[15px]">
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Протестировал в коридорных тестах</li>
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Сравнил количество действий до и после</li>
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Замерил время прохождения сценария</li>
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Убедился что сценарий проходится без возвратов</li>
              </ul>
            </div>
            <div>
              <span className="inline-block px-3 py-1 bg-[#1C1C1C] text-[#2ebd59] rounded-[6px] text-sm font-medium mb-6">Разработка</span>
              <ul className="space-y-4 text-[#9C9C9C] text-[15px]">
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Передал макеты и проработал крайние сценарии</li>
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Собрал JSON токенов из текущей ДС</li>
                <li className="flex gap-3"><span className="text-zinc-600">—</span> Провёл UI-ревью вместе с разработчиками</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Block 6: Решение (Placeholder) */}
        <section aria-label="Решение">
          <div className="mb-10">
            <h2 className="text-[32px] font-medium text-white mb-4 tracking-tight">Решение (Интерфейс)</h2>
            <p className="text-[#9C9C9C] text-[16px] max-w-2xl">
              Я переработал сценарий публикации: убрал лишние обязательные шаги, отложил второстепенные настройки и ввёл единую иерархию контента.
            </p>
          </div>
          <div className="grid gap-6">
            <div className="w-full aspect-video bg-[#1C1C1C] border border-dashed border-zinc-700/50 rounded-[20px] flex items-center justify-center text-zinc-500 font-medium p-8 text-center hover:bg-zinc-800/50 transition-colors">
              Скриншот нового интерфейса редактирования (без модальных окон)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="w-full aspect-[4/3] bg-[#1C1C1C] border border-dashed border-zinc-700/50 rounded-[20px] flex items-center justify-center text-zinc-500 font-medium text-center p-8 hover:bg-zinc-800/50 transition-colors">
                Детали интерфейса / Базовый юнит "Урок"
              </div>
              <div className="w-full aspect-[4/3] bg-[#1C1C1C] border border-dashed border-zinc-700/50 rounded-[20px] flex items-center justify-center text-zinc-500 font-medium text-center p-8 hover:bg-zinc-800/50 transition-colors">
                Новый Task Flow
              </div>
            </div>
          </div>
        </section>

        {/* Block 7: Результат (Separated metrics) */}
        <section aria-label="Результат">
          <h2 className="text-[32px] font-medium text-white mb-10 tracking-tight">
            Результат
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 border-t border-zinc-800 pt-16">
            <div>
              <p className="text-[#9C9C9C] text-[16px] mb-4">Время создания курса</p>
              <div className="flex items-baseline gap-4 mb-2">
                <span className="text-[80px] font-medium text-[#2ebd59] tracking-tighter leading-none">14</span>
                <span className="text-[32px] text-[#A0A0A0] font-normal">мин</span>
              </div>
              <p className="text-[16px] text-zinc-500 font-medium mt-2">18 мин → 14 мин (–22%)</p>
            </div>
            <div>
              <p className="text-[#9C9C9C] text-[16px] mb-4">Шагов в сценарии</p>
              <div className="flex items-baseline gap-4 mb-2">
                <span className="text-[80px] font-medium text-white tracking-tighter leading-none">6</span>
                <span className="text-[32px] text-[#A0A0A0] font-normal">шагов</span>
              </div>
              <p className="text-[16px] text-zinc-500 font-medium mt-2">9 → 6 шагов</p>
            </div>
          </div>
        </section>

        {/* Block 8: Ретроспектива */}
        <section aria-label="Ретроспектива" className="pb-32">
          <h2 className="text-[32px] font-medium text-white mb-10 tracking-tight">
            Ретроспектива
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#1C1C1C] rounded-[16px] p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-8 right-8 text-zinc-600">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </div>
              <h3 className="text-[24px] font-medium text-white mb-8">Что не сработало</h3>
              <p className="text-[#9C9C9C] text-[16px] leading-[26px] mb-4">
                Модель &quot;модуль → урок&quot; в первой реализации не прижилась: авторы путались в иерархии и дублировали сущности.
              </p>
              <p className="text-[#9C9C9C] text-[16px] leading-[26px]">
                Дополнительный уровень структуры увеличивал время на организацию — вместо того чтобы освободить время на контент.
              </p>
            </div>

            <div className="bg-[#1C1C1C] rounded-[16px] p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-8 right-8 text-[#2ebd59]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <h3 className="text-[24px] font-medium text-white mb-8">Что сработало</h3>
              <ul className="space-y-6 text-[#9C9C9C] text-[16px] leading-[24px]">
                <li className="flex gap-4">
                  <span className="text-[#2ebd59] mt-1 flex-shrink-0">•</span>
                  <span>Редактирование на странице вместо модальных окон убрало фрагментацию и сократило контекст.</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-[#2ebd59] mt-1 flex-shrink-0">•</span>
                  <span>Отдельная навигационная сущность &quot;Урок&quot; ускорила доступ к редактированию и упростила восприятие.</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-[#2ebd59] mt-1 flex-shrink-0">•</span>
                  <span>Урок как базовая единица контента упростил масштабирование системы в будущем.</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-[#2ebd59] mt-1 flex-shrink-0">•</span>
                  <span>Устранены проблемы с дублированием и изменением порядка элементов.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
