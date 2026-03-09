import Image from "next/image";
import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen py-16 px-4 sm:px-6 md:px-12 lg:px-24 bg-[#0D0D0D]">
      <div className="max-w-[1240px] mx-auto flex flex-col gap-6">

        {/* Block 1: Hero & Problem Bento (First Screen) */}
        <section aria-label="Hero Bento Grid" className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-8">

          {/* 1. Context Tile (Top Left) */}
          <div className="md:col-span-8 md:row-span-2 bg-[#1C1C1C] rounded-[32px] p-8 md:p-12 flex flex-col justify-center">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-[#262626] text-[#9C9C9C] rounded-full text-[14px] font-medium tracking-wide">
                Яндекс • Product Design
              </span>
            </div>
            <h1 className="text-[32px] md:text-[40px] xl:text-[48px] font-medium text-white leading-[1.1] tracking-tight mb-4">
              EdTech Admin Panel: редизайн процесса создания курсов
            </h1>
            <p className="text-[#9C9C9C] text-[16px] md:text-[18px] leading-relaxed">
              Упростил архитектуру платформы, отказался от модальных окон и сократил время публикации на 22%.
            </p>
          </div>

          {/* 2. Visual Anchor 1 (18 min) */}
          <div className="md:col-span-4 bg-[#1C1C1C] rounded-[32px] p-8 md:p-10 flex flex-col justify-center">
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-[64px] md:text-[80px] font-medium text-white leading-none tracking-tighter">18</span>
              <span className="text-[24px] text-zinc-500">мин</span>
            </div>
            <p className="text-[#888888] text-[16px] leading-relaxed">
              среднее время создания курса
            </p>
          </div>

          {/* 3. Visual Anchor 2 (58%) */}
          <div className="md:col-span-4 bg-[#1C1C1C] rounded-[32px] p-8 md:p-10 flex flex-col justify-center">
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-[64px] md:text-[80px] font-medium text-white leading-none tracking-tighter">58%</span>
            </div>
            <p className="text-[#888888] text-[16px] leading-relaxed">
              возвращались переделывать структуру
            </p>
          </div>

          {/* 4. Placeholder Screenshot Tile */}
          <div className="md:col-span-12 bg-white/5 border border-dashed border-white/20 rounded-[32px] p-8 md:p-12 flex items-center justify-center min-h-[400px] hover:bg-white/10 transition-colors">
            <span className="text-zinc-500 font-medium text-center">
              Скриншот "До / После" интерфейса
            </span>
          </div>
        </section>

        {/* 5. Problem / Diagnosis Text (Outside the tiles) */}
        <section aria-label="Диагноз" className="mt-8 mb-16 px-4 md:px-8">
          <div className="max-w-2xl">
            <h3 className="text-[20px] md:text-[24px] font-medium text-white mb-6">Диагноз</h3>
            <p className="text-[#9C9C9C] text-[16px] leading-[26px] mb-4">
              Перегруженный первый экран смешивал обязательное и второстепенное.
            </p>
            <p className="text-[#9C9C9C] text-[16px] leading-[26px] mb-4">
              Автор терял фокус ещё до того, как напишет первый урок.
            </p>
            <p className="text-[#9C9C9C] text-[16px] leading-[26px]">
              Модальная логика создавала лишние действия, а дополнительный уровень иерархии ломал предсказуемость.
            </p>
          </div>
        </section>

        {/* ======================================= */}
        {/* Block 2: Success Criteria Bento         */}
        {/* ======================================= */}
        <section aria-label="Success Criteria" className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-16">
          <div className="md:col-span-12 mb-2">
            <h2 className="text-[28px] md:text-[32px] font-medium text-white tracking-tight">Критерии успеха</h2>
          </div>

          {/* Tile 1: Baseline target 1 */}
          <div className="md:col-span-4 bg-[#1C1C1C] rounded-[24px] p-8 md:p-12 flex flex-col justify-between">
            <p className="text-[#9C9C9C] text-[16px] mb-6">Среднее время создания</p>
            <div>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-[64px] font-medium text-white tracking-tighter leading-none">18</span>
                <span className="text-[24px] text-zinc-500 font-normal">мин</span>
              </div>
              <p className="text-sm text-[#555] uppercase tracking-wider font-semibold mt-2">Baseline</p>
            </div>
          </div>

          {/* Tile 2: Baseline target 2 */}
          <div className="md:col-span-4 bg-[#1C1C1C] rounded-[24px] p-8 md:p-12 flex flex-col justify-between">
            <p className="text-[#9C9C9C] text-[16px] mb-6">Публикация в первый день</p>
            <div>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-[64px] font-medium text-white tracking-tighter leading-none">41%</span>
              </div>
              <p className="text-sm text-[#555] uppercase tracking-wider font-semibold mt-2">Baseline</p>
            </div>
          </div>

          {/* Tile 3: Key Indicator Context */}
          <div className="md:col-span-4 bg-[#1C1C1C] rounded-[24px] p-8 md:p-12 flex flex-col justify-center">
            <p className="text-[#9C9C9C] text-[16px] leading-[26px]">
              <span className="text-white font-medium block mb-2">Ключевой показатель:</span>
              Автор, который не публикует в первый день, чаще всего не возвращается вообще.
            </p>
          </div>
        </section>

        {/* ======================================= */}
        {/* Block 3: Insights Bento                 */}
        {/* ======================================= */}
        <section aria-label="Ключевые инсайты" className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-16">
          <div className="md:col-span-12 mb-2">
            <h2 className="text-[28px] md:text-[32px] font-medium text-white tracking-tight mb-4">Ключевые инсайты</h2>
            <p className="text-[#9C9C9C] text-[16px] max-w-2xl">
              Я провёл <span className="text-white">8 интервью</span> и опрос среди администраторов, которые регулярно создают курсы и редактируют структуру.
            </p>
          </div>

          {/* Insight 1 Tile */}
          <div className="md:col-span-6 bg-[#1C1C1C] rounded-[24px] p-8 md:p-12 flex flex-col">
            <h3 className="text-[20px] md:text-[24px] font-medium text-white leading-snug mb-8">
              <span className="text-[#A515E9] mr-3">#1</span> Модальная логика создаёт лишние действия и увеличивает время.
            </h3>
            <div className="space-y-4 flex-grow">
              <div className="bg-[#262626] rounded-[16px] p-6 text-[#9C9C9C] text-[15px] leading-relaxed">
                <span className="block text-white font-medium mb-3">4/8</span>
                «Чтобы изменить порядок уроков, нужно открывать модальное окно — это занимает лишнее время»
              </div>
              <div className="bg-[#262626] rounded-[16px] p-6 text-[#9C9C9C] text-[15px] leading-relaxed">
                <span className="block text-white font-medium mb-3">5/8</span>
                «До начала наполнения приходится пройти слишком много шагов»
              </div>
            </div>
          </div>

          {/* Insight 2 Tile */}
          <div className="md:col-span-6 bg-[#1C1C1C] rounded-[24px] p-8 md:p-12 flex flex-col">
            <h3 className="text-[20px] md:text-[24px] font-medium text-white leading-snug mb-8">
              <span className="text-[#A515E9] mr-3">#2</span> Дополнительный уровень иерархии усложняет навигацию.
            </h3>
            <div className="space-y-4 flex-grow">
              <div className="bg-[#262626] rounded-[16px] p-6 text-[#9C9C9C] text-[15px] leading-relaxed">
                <span className="block text-white font-medium mb-3">3/8</span>
                «Я не всегда понимаю, в каком модуле нахожусь — приходится возвращаться и проверять»
              </div>
              <div className="bg-[#262626] rounded-[16px] p-6 text-[#9C9C9C] text-[15px] leading-relaxed">
                <span className="block text-white font-medium mb-3">4/8</span>
                «Когда перемещаешь урок между модулями, не всегда понятно, куда он попал»
              </div>
            </div>
          </div>

          {/* Conclusion Tile */}
          <div className="md:col-span-12 bg-[#1C1C1C] bg-gradient-to-r from-[#1C1C1C] to-[#15B6E9]/10 border border-[#15B6E9]/20 rounded-[24px] p-8 md:p-12 flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="flex-1">
              <p className="text-white text-[18px] md:text-[20px] font-medium leading-relaxed mb-3">
                Текущий сценарий перегружен структурными операциями и контекстными переключениями.
              </p>
              <p className="text-[#9C9C9C] text-[16px] leading-relaxed">
                Упрощение навигации и сокращение количества действий — ключ к ускорению создания курса и снижению операционной нагрузки.
              </p>
            </div>
          </div>
        </section>

        {/* ======================================= */}
        {/* Block 4: Hypotheses Bento               */}
        {/* ======================================= */}
        <section aria-label="Гипотезы" className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-16">
          <div className="md:col-span-12 mb-2">
            <h2 className="text-[28px] md:text-[32px] font-medium text-white tracking-tight mb-4">Гипотезы</h2>
            <p className="text-[#9C9C9C] text-[16px] max-w-2xl">
              Три проблемы действуют вместе и создают перегруженный сценарий. Каждая гипотеза проверяет одну из них отдельно.
            </p>
          </div>

          <div className="md:col-span-4 bg-[#1C1C1C] rounded-[24px] p-8 md:p-10 border-t-2 border-[#E22D79]">
            <span className="text-[#E22D79] font-medium mb-6 block text-xl">#1</span>
            <p className="text-[#9C9C9C] text-[16px] leading-[26px]">
              <span className="text-white">Если</span> перенести редактирование из модальных окон на страницу — <span className="text-white">сократятся</span> контекстные переключения и ускорится работа.
            </p>
          </div>

          <div className="md:col-span-4 bg-[#1C1C1C] rounded-[24px] p-8 md:p-10 border-t-2 border-[#E22D79]">
            <span className="text-[#E22D79] font-medium mb-6 block text-xl">#2</span>
            <p className="text-[#9C9C9C] text-[16px] leading-[26px]">
              <span className="text-white">Если</span> сократить сценарий с 9 до 6 шагов — <span className="text-white">уменьшится</span> время подготовки и вероятность возврата.
            </p>
          </div>

          <div className="md:col-span-4 bg-[#1C1C1C] rounded-[24px] p-8 md:p-10 border-t-2 border-[#E22D79]">
            <span className="text-[#E22D79] font-medium mb-6 block text-xl">#3</span>
            <p className="text-[#9C9C9C] text-[16px] leading-[26px]">
              <span className="text-white">Если</span> сделать урок основной единицей контента — <span className="text-white">структура станет</span> устойчивее при переносах и редактировании.
            </p>
          </div>
        </section>

        {/* ======================================= */}
        {/* Block 5: Process Bento                  */}
        {/* ======================================= */}
        <section aria-label="Процесс работы" className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-16">
          <div className="md:col-span-12 mb-2">
            <h2 className="text-[28px] md:text-[32px] font-medium text-white tracking-tight mb-4">Процесс работы</h2>
            <p className="text-[#9C9C9C] text-[16px] max-w-2xl">
              На каждом этапе итерации я проверял решения через тестирование с администраторами.
            </p>
          </div>

          {/* 6 Stage Tiles */}
          <div className="md:col-span-4 bg-[#1C1C1C] rounded-[24px] p-8 md:p-10">
            <span className="inline-block px-3 py-1 bg-[#262626] text-[#15B6E9] rounded-[8px] text-sm font-medium mb-8">Погружение</span>
            <ul className="space-y-4 text-[#9C9C9C] text-[15px]">
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Обсудил проблему с продуктовой командой</li>
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Разобрал сценарий создания курса</li>
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Изучил частые вопросы</li>
            </ul>
          </div>

          <div className="md:col-span-4 bg-[#1C1C1C] rounded-[24px] p-8 md:p-10">
            <span className="inline-block px-3 py-1 bg-[#262626] text-[#15B6E9] rounded-[8px] text-sm font-medium mb-8">Исследование</span>
            <ul className="space-y-4 text-[#9C9C9C] text-[15px]">
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Провёл опрос администраторов</li>
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Выявил паттерны боли</li>
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Разобрал текущий task flow</li>
            </ul>
          </div>

          <div className="md:col-span-4 bg-[#1C1C1C] rounded-[24px] p-8 md:p-10">
            <span className="inline-block px-3 py-1 bg-[#262626] text-[#A515E9] rounded-[8px] text-sm font-medium mb-8">Гипотезы</span>
            <ul className="space-y-4 text-[#9C9C9C] text-[15px]">
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Сократить шаги в сценарии</li>
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Убрать модальные окна</li>
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Упростить структуру</li>
            </ul>
          </div>

          <div className="md:col-span-4 bg-[#1C1C1C] rounded-[24px] p-8 md:p-10">
            <span className="inline-block px-3 py-1 bg-[#262626] text-[#E22D79] rounded-[8px] text-sm font-medium mb-8">Прототипы</span>
            <ul className="space-y-4 text-[#9C9C9C] text-[15px]">
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Составил AS IS и TO BE task flow</li>
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Создал обновлённую логику редактирования</li>
            </ul>
          </div>

          <div className="md:col-span-4 bg-[#1C1C1C] rounded-[24px] p-8 md:p-10">
            <span className="inline-block px-3 py-1 bg-[#262626] text-[#E22D79] rounded-[8px] text-sm font-medium mb-8">Валидация</span>
            <ul className="space-y-4 text-[#9C9C9C] text-[15px]">
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Провёл коридорные тесты</li>
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Сравнил количество действий</li>
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Замерил время сценария</li>
            </ul>
          </div>

          <div className="md:col-span-4 bg-[#1C1C1C] rounded-[24px] p-8 md:p-10">
            <span className="inline-block px-3 py-1 bg-[#262626] text-[#2ebd59] rounded-[8px] text-sm font-medium mb-8">Разработка</span>
            <ul className="space-y-4 text-[#9C9C9C] text-[15px]">
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Передал макеты в разработку</li>
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> Собрал JSON токенов</li>
              <li className="flex gap-3 leading-relaxed"><span className="text-zinc-600">—</span> UI-ревью с разработчиками</li>
            </ul>
          </div>
        </section>

        {/* ======================================= */}
        {/* Block 6: Solution Bento                 */}
        {/* ======================================= */}
        <section aria-label="Решение" className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-16">
          <div className="md:col-span-12 mb-2">
            <h2 className="text-[28px] md:text-[32px] font-medium text-white tracking-tight mb-4">Решение</h2>
          </div>

          {/* Main Solution text tile */}
          <div className="md:col-span-4 bg-[#1C1C1C] rounded-[24px] p-8 md:p-12 flex flex-col justify-center">
            <h3 className="text-[20px] md:text-[24px] font-medium text-white mb-6">Переработка сценария</h3>
            <p className="text-[#9C9C9C] text-[16px] leading-[26px]">
              Убрали лишние обязательные шаги, отложили второстепенные настройки и ввели единую иерархию контента, где «Урок» выступает базовым юнитом.
            </p>
          </div>

          {/* Big interface screenshot tile */}
          <div className="md:col-span-8 border border-dashed border-zinc-700/50 rounded-[24px] p-10 flex items-center justify-center min-h-[300px] hover:bg-zinc-800/20 transition-colors">
            <span className="text-zinc-500 font-medium text-center">
              Скриншот нового интерфейса (без модальных окон)
            </span>
          </div>

          {/* Detail interface tiles */}
          <div className="md:col-span-6 border border-dashed border-zinc-700/50 rounded-[24px] p-10 flex items-center justify-center min-h-[250px] hover:bg-zinc-800/20 transition-colors">
            <span className="text-zinc-500 font-medium text-center">Детали: Базовый юнит "Урок"</span>
          </div>

          <div className="md:col-span-6 border border-dashed border-zinc-700/50 rounded-[24px] p-10 flex items-center justify-center min-h-[250px] hover:bg-zinc-800/20 transition-colors">
            <span className="text-zinc-500 font-medium text-center">Новый Task Flow</span>
          </div>
        </section>

        {/* ======================================= */}
        {/* Block 7: Result Bento                   */}
        {/* ======================================= */}
        <section aria-label="Результат" className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-16">
          <div className="md:col-span-12 mb-2">
            <h2 className="text-[28px] md:text-[32px] font-medium text-white tracking-tight">Результат</h2>
          </div>

          <div className="md:col-span-6 bg-[#1C1C1C] rounded-[24px] p-8 md:p-12">
            <p className="text-[#9C9C9C] text-[16px] mb-8">Время создания курса</p>
            <div className="flex items-baseline gap-4 mb-4">
              <span className="text-[80px] md:text-[96px] font-medium text-[#2ebd59] tracking-tighter leading-none">14</span>
              <span className="text-[32px] text-[#A0A0A0] font-normal">мин</span>
            </div>
            <p className="text-[16px] text-zinc-500 font-medium">18 мин → 14 мин (–22%)</p>
          </div>

          <div className="md:col-span-6 bg-[#1C1C1C] rounded-[24px] p-8 md:p-12">
            <p className="text-[#9C9C9C] text-[16px] mb-8">Шагов в сценарии</p>
            <div className="flex items-baseline gap-4 mb-4">
              <span className="text-[80px] md:text-[96px] font-medium text-white tracking-tighter leading-none">6</span>
              <span className="text-[32px] text-[#A0A0A0] font-normal">шагов</span>
            </div>
            <p className="text-[16px] text-zinc-500 font-medium">9 → 6 шагов</p>
          </div>

          <div className="md:col-span-12 bg-[#1C1C1C] rounded-[24px] p-8 md:p-12 md:flex md:items-center md:justify-between">
            <p className="text-[#9C9C9C] text-[16px] md:mb-0 mb-4">Доля авторов, публикующих в первый день</p>
            <p className="text-[18px] text-zinc-400 font-medium">Не замерялась в этом цикле</p>
          </div>
        </section>

        {/* ======================================= */}
        {/* Block 8: Retro Bento                    */}
        {/* ======================================= */}
        <section aria-label="Ретроспектива" className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-16 pb-32">
          <div className="md:col-span-12 mb-2">
            <h2 className="text-[28px] md:text-[32px] font-medium text-white tracking-tight">Ретроспектива</h2>
          </div>

          <div className="md:col-span-6 bg-[#1C1C1C] rounded-[24px] p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-8 right-8 text-zinc-600">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </div>
            <h3 className="text-[20px] md:text-[24px] font-medium text-white mb-8">Что не сработало</h3>
            <p className="text-[#9C9C9C] text-[16px] leading-[26px] mb-4">
              Модель "модуль → урок" в первой реализации не прижилась: авторы путались в иерархии и дублировали сущности.
            </p>
            <p className="text-[#9C9C9C] text-[16px] leading-[26px]">
              Дополнительный уровень структуры увеличивал время на организацию — вместо того чтобы освободить время на контент.
            </p>
          </div>

          <div className="md:col-span-6 bg-[#1C1C1C] rounded-[24px] p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-8 right-8 text-[#2ebd59]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h3 className="text-[20px] md:text-[24px] font-medium text-white mb-8">Что сработало</h3>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <span className="text-[#2ebd59] mt-1 shrink-0">●</span>
                <span className="text-[#9C9C9C] text-[16px] leading-[26px]">Редактирование на странице вместо модальных окон убрало фрагментацию.</span>
              </li>
              <li className="flex gap-4">
                <span className="text-[#2ebd59] mt-1 shrink-0">●</span>
                <span className="text-[#9C9C9C] text-[16px] leading-[26px]">Отдельная навигационная сущность "Урок" ускорила доступ.</span>
              </li>
              <li className="flex gap-4">
                <span className="text-[#2ebd59] mt-1 shrink-0">●</span>
                <span className="text-[#9C9C9C] text-[16px] leading-[26px]">Урок как базовая единица контента упростил масштабирование.</span>
              </li>
            </ul>
          </div>
        </section>

      </div>
    </main>
  );
}
