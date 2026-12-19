import { Question } from '../types/game';

export const QUESTIONS: Question[] = [
  // ==========================================
  // GRADE 1 (6 fast, visual, instant-grasp puzzles)
  // ==========================================
  {
    id: 'g1-pattern-shapes',
    grade: 1,
    category: 'pattern',
    prompt: {
      uz: 'Keyingi shakl qaysi?',
      ru: 'Какая фигура следующая?',
      en: 'Which shape comes next?',
    },
    visual: {
      kind: 'sequence',
      items: [
        { symbol: '●', color: 'teal' },
        { symbol: '▲', color: 'amber' },
        { symbol: '●', color: 'teal' },
        { symbol: '▲', color: 'amber' },
        { symbol: '●', color: 'teal' },
        { symbol: '?', color: 'slate', missing: true },
      ],
    },
    options: {
      uz: ['● Doira', '▲ Uchburchak', '■ Kvadrat'],
      ru: ['● Круг', '▲ Треугольник', '■ Квадрат'],
      en: ['● Circle', '▲ Triangle', '■ Square'],
    },
    correctIndex: 1,
    explanation: {
      uz: 'Doira va uchburchak almashib keladi: keyingisi ▲.',
      ru: 'Круг и треугольник чередуются: дальше ▲.',
      en: 'Circle and triangle take turns: next is ▲.',
    },
  },
  {
    id: 'g1-algo-plant',
    grade: 1,
    category: 'algorithm',
    prompt: {
      uz: 'Gul ekishda birinchi qadam qaysi?',
      ru: 'Что делают сначала, чтобы вырос цветок?',
      en: 'What is the first step to grow a flower?',
    },
    visual: {
      kind: 'steps',
      steps: [
        { icon: '❓', text: { uz: '1. ???', ru: '1. ???', en: '1. ???' } },
        { icon: '💧', text: { uz: '2. Suv quyish', ru: '2. Полить', en: '2. Water it' } },
        { icon: '🌷', text: { uz: '3. Gul ochiladi', ru: '3. Цветок растёт', en: '3. Flower blooms' } },
      ],
    },
    options: {
      uz: ['🌱 Urug‘ ekish', '✂️ Gulni kesish', '🍎 Olma yeyish'],
      ru: ['🌱 Посадить семечко', '✂️ Срезать цветок', '🍎 Съесть яблоко'],
      en: ['🌱 Plant a seed', '✂️ Cut the flower', '🍎 Eat an apple'],
    },
    correctIndex: 0,
    explanation: {
      uz: 'Avval urug‘ ekiladi, keyin suv quyiladi.',
      ru: 'Сначала сажают семечко, потом поливают.',
      en: 'First plant the seed, then water it.',
    },
  },
  {
    id: 'g1-informatics-mouse',
    grade: 1,
    category: 'informatics',
    prompt: {
      uz: 'Ekrandagi strelkani nima harakatlantiradi?',
      ru: 'Что двигает стрелку на экране?',
      en: 'What moves the arrow on the screen?',
    },
    options: {
      uz: ['🖨️ Printer', '🎧 Quloqchin', '🖱️ Sichqoncha'],
      ru: ['🖨️ Принтер', '🎧 Наушники', '🖱️ Мышка'],
      en: ['🖨️ Printer', '🎧 Headphones', '🖱️ Mouse'],
    },
    correctIndex: 2,
    explanation: {
      uz: 'Sichqoncha ekrandagi strelkani boshqaradi.',
      ru: 'Компьютерная мышка двигает стрелку.',
      en: 'A mouse moves the arrow on screen.',
    },
  },
  {
    id: 'g1-logic-riddle-shadow',
    grade: 1,
    category: 'logic',
    prompt: {
      uz: 'Yorug‘da ko‘rinadi, qorong‘ida yo‘qoladi. U nima?',
      ru: 'На свету видна, в темноте исчезает. Что это?',
      en: 'Seen in the light, gone in the dark. What is it?',
    },
    options: {
      uz: ['🎈 Shar', '🎒 Sumka', '🌑 Soya'],
      ru: ['🎈 Шарик', '🎒 Рюкзак', '🌑 Тень'],
      en: ['🎈 Balloon', '🎒 Backpack', '🌑 Shadow'],
    },
    correctIndex: 2,
    explanation: {
      uz: 'Soya faqat yorug‘lik bor joyda bo‘ladi.',
      ru: 'Тень появляется только на свету.',
      en: 'A shadow only appears in light.',
    },
  },
  {
    id: 'g1-algo-directions',
    grade: 1,
    category: 'algorithm',
    prompt: {
      uz: 'Quyoncha sabziga yetishi uchun qaysi strelka kerak?',
      ru: 'Какая стрелка нужна зайчику до морковки?',
      en: 'Which arrow helps the bunny reach the carrot?',
    },
    visual: {
      kind: 'sequence',
      items: [
        { symbol: '🐰', color: 'indigo' },
        { symbol: '➡️', color: 'teal' },
        { symbol: '➡️', color: 'teal' },
        { symbol: '?', color: 'slate', missing: true },
        { symbol: '🥕', color: 'amber' },
      ],
    },
    options: {
      uz: ['➡️ O‘ngga', '⬅️ Chapga', '⬇️ Pastga'],
      ru: ['➡️ Направо', '⬅️ Налево', '⬇️ Вниз'],
      en: ['➡️ Right', '⬅️ Left', '⬇️ Down'],
    },
    correctIndex: 0,
    explanation: {
      uz: 'Sabzi o‘ng tomonda, demak ➡️ kerak.',
      ru: 'Морковка справа, нужна стрелка ➡️.',
      en: 'The carrot is on the right, so pick ➡️.',
    },
  },
  {
    id: 'g1-logic-odd-one',
    grade: 1,
    category: 'logic',
    prompt: {
      uz: 'Qaysi biri ortiqcha?',
      ru: 'Что здесь лишнее?',
      en: 'Which one does not belong?',
    },
    visual: {
      kind: 'sequence',
      items: [
        { symbol: '🍎', color: 'rose' },
        { symbol: '🍌', color: 'amber' },
        { symbol: '🍇', color: 'indigo' },
        { symbol: '👟', color: 'slate' },
      ],
    },
    options: {
      uz: ['🍎 Olma', '👟 Krossovka', '🍌 Banan'],
      ru: ['🍎 Яблоко', '👟 Кроссовок', '🍌 Банан'],
      en: ['🍎 Apple', '👟 Sneaker', '🍌 Banana'],
    },
    correctIndex: 1,
    explanation: {
      uz: 'Qolganlari meva, krossovka esa oyoq kiyim.',
      ru: 'Остальное — фрукты, а кроссовок — обувь.',
      en: 'The others are fruits; a sneaker is a shoe.',
    },
  },

  // ==========================================
  // GRADE 2 (6 fast, simple logic & coding basics)
  // ==========================================
  {
    id: 'g2-condition-rain',
    grade: 2,
    category: 'condition',
    prompt: {
      uz: 'Hozir yomg‘ir yog‘yapti. Robot nima qiladi?',
      ru: 'Сейчас идёт дождь. Что сделает робот?',
      en: 'It is raining now. What will the robot do?',
    },
    visual: {
      kind: 'condition',
      conditionLabel: {
        uz: 'AGAR yomg‘ir yog‘sa',
        ru: 'ЕСЛИ дождь',
        en: 'IF raining',
      },
      thenLabel: {
        uz: 'UNDA ☂️ Soyabon ol',
        ru: 'ТО ☂️ Возьми зонт',
        en: 'THEN ☂️ Umbrella',
      },
      elseLabel: {
        uz: 'AKS HOLDA 😎 Ko‘zoynak',
        ru: 'ИНАЧЕ 😎 Очки',
        en: 'ELSE 😎 Sunglasses',
      },
      inputState: {
        uz: 'Hozir: 🌧️ Yomg‘ir',
        ru: 'Сейчас: 🌧️ Дождь',
        en: 'Now: 🌧️ Rain',
      },
    },
    options: {
      uz: ['😎 Ko‘zoynak taqadi', '⛷️ Chang‘i uchadi', '☂️ Soyabon oladi'],
      ru: ['😎 Наденет очки', '⛷️ Поедет на лыжах', '☂️ Возьмёт зонт'],
      en: ['😎 Wear sunglasses', '⛷️ Go skiing', '☂️ Take an umbrella'],
    },
    correctIndex: 2,
    explanation: {
      uz: 'Yomg‘ir yog‘gani uchun soyabon oladi.',
      ru: 'Идёт дождь — значит берёт зонт.',
      en: 'Since it is raining, it takes an umbrella.',
    },
  },
  {
    id: 'g2-pattern-colors',
    grade: 2,
    category: 'pattern',
    prompt: {
      uz: 'Keyingi rang qaysi?',
      ru: 'Какой цвет следующий?',
      en: 'Which color comes next?',
    },
    visual: {
      kind: 'sequence',
      items: [
        { symbol: '★', color: 'amber' },
        { symbol: '★', color: 'amber' },
        { symbol: '●', color: 'teal' },
        { symbol: '★', color: 'amber' },
        { symbol: '★', color: 'amber' },
        { symbol: '?', color: 'slate', missing: true },
      ],
    },
    options: {
      uz: ['★ Sariq yulduz', '● Moviy doira', '▲ Uchburchak'],
      ru: ['★ Жёлтая звезда', '● Голубой круг', '▲ Треугольник'],
      en: ['★ Yellow star', '● Teal circle', '▲ Triangle'],
    },
    correctIndex: 1,
    explanation: {
      uz: 'Ikki yulduzdan keyin doira keladi: ●.',
      ru: 'После двух звёзд идёт круг: ●.',
      en: 'After two stars comes a circle: ●.',
    },
  },
  {
    id: 'g2-cipher-icons',
    grade: 2,
    category: 'cipher',
    prompt: {
      uz: 'Belgilar qaysi so‘zni bildiradi?',
      ru: 'Какое слово зашифровано?',
      en: 'What word do the symbols spell?',
    },
    visual: {
      kind: 'cipher',
      pairs: [
        { code: '★', meaning: 'K' },
        { code: '●', meaning: 'O' },
        { code: '▲', meaning: 'D' },
      ],
      targetCode: '★ ● ▲',
    },
    options: {
      uz: ['KOD', 'DOK', 'OKK'],
      ru: ['KOD', 'DOK', 'OKK'],
      en: ['KOD', 'DOK', 'OKK'],
    },
    correctIndex: 0,
    explanation: {
      uz: '★ = K, ● = O, ▲ = D → KOD.',
      ru: '★ = K, ● = O, ▲ = D → KOD.',
      en: '★ = K, ● = O, ▲ = D → KOD.',
    },
  },
  {
    id: 'g2-informatics-keyboard',
    grade: 2,
    category: 'informatics',
    prompt: {
      uz: 'So‘zlar orasiga bo‘sh joyni qaysi tugma qo‘yadi?',
      ru: 'Какая клавиша ставит пробел между словами?',
      en: 'Which key puts a space between words?',
    },
    options: {
      uz: ['Enter', 'Probel (Space)', 'Shift'],
      ru: ['Enter', 'Пробел (Space)', 'Shift'],
      en: ['Enter', 'Spacebar', 'Shift'],
    },
    correctIndex: 1,
    explanation: {
      uz: 'Eng uzun tugma — Probel (Space).',
      ru: 'Самая длинная клавиша — Пробел.',
      en: 'The long Spacebar key adds spaces.',
    },
  },
  {
    id: 'g2-logic-race',
    grade: 2,
    category: 'logic',
    prompt: {
      uz: 'Aziz 2-o‘rindagi boladan o‘zib ketdi. U nechanchi o‘rinda?',
      ru: 'Азиз обогнал того, кто бежал 2-м. Какой он теперь?',
      en: 'Aziz passed 2nd place. What place is he now?',
    },
    options: {
      uz: ['1-o‘rinda', '3-o‘rinda', '2-o‘rinda'],
      ru: ['На 1-м месте', 'На 3-м месте', 'На 2-м месте'],
      en: ['1st place', '3rd place', '2nd place'],
    },
    correctIndex: 2,
    explanation: {
      uz: '2-o‘rindagi bolaning joyiga o‘tdingiz — 2-o‘rin!',
      ru: 'Ты занял место второго — стал 2-м!',
      en: 'You took the 2nd runner’s spot — 2nd place!',
    },
  },
  {
    id: 'g2-algo-robot-grid',
    grade: 2,
    category: 'algorithm',
    prompt: {
      uz: 'Robot tepaga qarab turib o‘ngga burildi. Endi qayerga qarayapti?',
      ru: 'Робот смотрел вверх и повернул направо. Куда он смотрит?',
      en: 'Robot faced UP and turned RIGHT. Which way does it face?',
    },
    visual: {
      kind: 'steps',
      steps: [
        { icon: '⬆️', text: { uz: 'Tepaga qaragan', ru: 'Смотрел вверх', en: 'Facing Up' } },
        { icon: '↪️', text: { uz: 'O‘ngga burildi', ru: 'Поворот направо', en: 'Turned right' } },
      ],
    },
    options: {
      uz: ['➡️ O‘ngga', '⬅️ Chapga', '⬇️ Pastga'],
      ru: ['➡️ Направо', '⬅️ Налево', '⬇️ Вниз'],
      en: ['➡️ Right', '⬅️ Left', '⬇️ Down'],
    },
    correctIndex: 0,
    explanation: {
      uz: 'Tepadan o‘ngga burilganda ➡️ o‘ngga qaraydi.',
      ru: 'Если смотреть вверх и повернуть направо — смотришь ➡️.',
      en: 'Turning right from up faces ➡️ right.',
    },
  },

  // ==========================================
  // GRADE 3 (6 fast, intuitive logic & informatics puzzles — zero slow math)
  // ==========================================
  {
    id: 'g3-algo-repeat-visual',
    grade: 3,
    category: 'algorithm',
    prompt: {
      uz: 'Robot buyruqni 2 marta takrorlasa, jami nechta ★ chizadi?',
      ru: 'Если повторить команду 2 раза, сколько ★ нарисует робот?',
      en: 'If the robot repeats this 2 times, how many ★ does it draw?',
    },
    visual: {
      kind: 'steps',
      steps: [
        { icon: '🔁', text: { uz: '2 marta takrorla:', ru: 'Повтори 2 раза:', en: 'Repeat 2 times:' } },
        { icon: '⭐', text: { uz: '★★ chiz', ru: 'Нарисуй ★★', en: 'Draw ★★' } },
      ],
    },
    options: {
      uz: ['4 ta (★★★★)', '2 ta (★★)', '6 ta (★★★★★★)'],
      ru: ['4 (★★★★)', '2 (★★)', '6 (★★★★★★)'],
      en: ['4 (★★★★)', '2 (★★)', '6 (★★★★★★)'],
    },
    correctIndex: 0,
    explanation: {
      uz: '2 marta ★★ chizsa, jami 4 ta yulduz bo‘ladi.',
      ru: '2 раза по ★★ — всего 4 звезды.',
      en: '2 times ★★ makes 4 stars.',
    },
  },
  {
    id: 'g3-condition-ticket',
    grade: 3,
    category: 'condition',
    prompt: {
      uz: 'Madinada chiroq yashil yondi. U nima qiladi?',
      ru: 'Загорелся зелёный свет. Что делать?',
      en: 'The light turned green. What should you do?',
    },
    visual: {
      kind: 'condition',
      conditionLabel: {
        uz: 'AGAR yashil yonsa',
        ru: 'ЕСЛИ зелёный',
        en: 'IF green light',
      },
      thenLabel: {
        uz: 'UNDA 🚶 Yur',
        ru: 'ТО 🚶 Иди',
        en: 'THEN 🚶 Walk',
      },
      elseLabel: {
        uz: 'AKS HOLDA ✋ To‘xta',
        ru: 'ИНАЧЕ ✋ Стой',
        en: 'ELSE ✋ Stop',
      },
      inputState: {
        uz: 'Hozir: 🟢 Yashil',
        ru: 'Сейчас: 🟢 Зелёный',
        en: 'Now: 🟢 Green',
      },
    },
    options: {
      uz: ['✋ To‘xtaydi', '🛌 Uxlaydi', '🚶 Yuradi'],
      ru: ['✋ Стоит', '🛌 Спит', '🚶 Идёт'],
      en: ['✋ Stop', '🛌 Sleep', '🚶 Walk'],
    },
    correctIndex: 2,
    explanation: {
      uz: 'Shart bajarildi (yashil), shuning uchun 🚶 Yuradi.',
      ru: 'Свет зелёный — работает ветка «ТО»: 🚶 Иди.',
      en: 'Green is true, so THEN runs: 🚶 Walk.',
    },
  },
  {
    id: 'g3-informatics-folder',
    grade: 3,
    category: 'informatics',
    prompt: {
      uz: 'Kompyuterda fayllar nimaning ichida saqlanadi?',
      ru: 'Во что складывают файлы на компьютере?',
      en: 'Where do we keep files organized on a computer?',
    },
    options: {
      uz: ['🗑️ Savatcha ichida', '📁 Papka ichida', '🔋 Batareya ichida'],
      ru: ['🗑️ В корзине', '📁 В папке', '🔋 В батарейке'],
      en: ['🗑️ In the trash', '📁 In a folder', '🔋 In the battery'],
    },
    correctIndex: 1,
    explanation: {
      uz: 'Fayllarni tartiblash uchun papka ishlatiladi.',
      ru: 'Папки помогают хранить файлы в порядке.',
      en: 'Folders keep files neatly grouped.',
    },
  },
  {
    id: 'g3-cipher-caesar',
    grade: 3,
    category: 'cipher',
    prompt: {
      uz: 'Belgilar qoidasiga qara: "ABA" kodi nimani bildiradi?',
      ru: 'Посмотри на таблицу: что значит код «ABA»?',
      en: 'Use the key: what does "ABA" mean?',
    },
    visual: {
      kind: 'cipher',
      pairs: [
        { code: 'A', meaning: '🌞' },
        { code: 'B', meaning: '🌙' },
      ],
      targetCode: 'A B A  →  ?',
    },
    options: {
      uz: ['🌞 🌙 🌞', '🌙 🌞 🌙', '🌞 🌞 🌙'],
      ru: ['🌞 🌙 🌞', '🌙 🌞 🌙', '🌞 🌞 🌙'],
      en: ['🌞 🌙 🌞', '🌙 🌞 🌙', '🌞 🌞 🌙'],
    },
    correctIndex: 0,
    explanation: {
      uz: 'A = 🌞, B = 🌙, demak ABA = 🌞 🌙 🌞.',
      ru: 'A = 🌞, B = 🌙, значит ABA = 🌞 🌙 🌞.',
      en: 'A = 🌞, B = 🌙, so ABA = 🌞 🌙 🌞.',
    },
  },
  {
    id: 'g3-logic-heights',
    grade: 3,
    category: 'logic',
    prompt: {
      uz: 'Ali Validan baland. Sami Alidan baland. Eng past bo‘yli kim?',
      ru: 'Али выше Вали, а Сами выше Али. Кто самый низкий?',
      en: 'Ali is taller than Vali. Sami is taller than Ali. Who is shortest?',
    },
    options: {
      uz: ['Ali', 'Vali', 'Sami'],
      ru: ['Али', 'Вали', 'Сами'],
      en: ['Ali', 'Vali', 'Sami'],
    },
    correctIndex: 1,
    explanation: {
      uz: 'Sami > Ali > Vali, demak eng pasti — Vali.',
      ru: 'Сами > Али > Вали, самый низкий — Вали.',
      en: 'Sami > Ali > Vali, so Vali is shortest.',
    },
  },
  {
    id: 'g3-informatics-delete',
    grade: 3,
    category: 'informatics',
    prompt: {
      uz: 'Keraksiz faylni o‘chirganda u qayerga tushadi?',
      ru: 'Куда попадает удалённый файл на компьютере?',
      en: 'Where does a deleted file go on a computer?',
    },
    options: {
      uz: ['🖨️ Printerga', '🔊 Karnayga', '🗑️ Savatchaga (Korzina)'],
      ru: ['🖨️ В принтер', '🔊 В колонку', '🗑️ В корзину'],
      en: ['🖨️ Printer', '🔊 Speaker', '🗑️ Recycle Bin / Trash'],
    },
    correctIndex: 2,
    explanation: {
      uz: 'O‘chirilgan fayllar avval savatchaga tushadi.',
      ru: 'Удалённые файлы сначала попадают в корзину.',
      en: 'Deleted files go to the Trash / Recycle Bin first.',
    },
  },

  // ==========================================
  // GRADE 4 (6 quick, engaging logic & elementary CS puzzles — zero heavy calculation)
  // ==========================================
  {
    id: 'g4-informatics-enter',
    grade: 4,
    category: 'informatics',
    prompt: {
      uz: 'Matn yozganda yangi qatorga tushish uchun qaysi tugma bosiladi?',
      ru: 'Какая клавиша переносит текст на новую строку?',
      en: 'Which key moves your text onto a new line?',
    },
    options: {
      uz: ['Space', 'Enter', 'Caps Lock'],
      ru: ['Space', 'Enter', 'Caps Lock'],
      en: ['Space', 'Enter', 'Caps Lock'],
    },
    correctIndex: 1,
    explanation: {
      uz: 'Enter tugmasi yangi qator ochadi va buyruqni tasdiqlaydi.',
      ru: 'Клавиша Enter переходит на новую строку.',
      en: 'Pressing Enter starts a new line.',
    },
  },
  {
    id: 'g4-informatics-wifi',
    grade: 4,
    category: 'informatics',
    prompt: {
      uz: 'Simsiz internet belgisi qaysi biri?',
      ru: 'Какой значок означает беспроводной интернет (Wi-Fi)?',
      en: 'Which icon shows wireless internet (Wi-Fi)?',
    },
    options: {
      uz: ['🔋 Batareya', '🔒 Qulf', '📶 Wi-Fi to‘lqinlari'],
      ru: ['🔋 Батарейка', '🔒 Замок', '📶 Волны Wi-Fi'],
      en: ['🔋 Battery', '🔒 Padlock', '📶 Wi-Fi waves'],
    },
    correctIndex: 2,
    explanation: {
      uz: 'To‘lqinsimon belgi simsiz Wi-Fi tarmog‘ini bildiradi.',
      ru: 'Значок с волнами показывает подключение к Wi-Fi.',
      en: 'The wave icon stands for a Wi-Fi connection.',
    },
  },
  {
    id: 'g4-condition-and',
    grade: 4,
    category: 'condition',
    prompt: {
      uz: 'Eshik ochilishi uchun Kalit VA Parol kerak. Timurning paroli yo‘q. Eshik ochiladimi?',
      ru: 'Нужны Ключ И Пароль. У Тимура нет пароля. Дверь откроется?',
      en: 'Door needs Key AND Password. Timur has no password. Does it open?',
    },
    visual: {
      kind: 'condition',
      conditionLabel: {
        uz: 'Kalit = HA  VA  Parol = HA',
        ru: 'Ключ = ДА  И  Пароль = ДА',
        en: 'Key = YES  AND  Password = YES',
      },
      thenLabel: {
        uz: 'UNDA 🚪 Ochiladi',
        ru: 'ТО 🚪 Откроется',
        en: 'THEN 🚪 Opens',
      },
      elseLabel: {
        uz: 'AKS HOLDA 🔒 Yopiq',
        ru: 'ИНАЧЕ 🔒 Закрыта',
        en: 'ELSE 🔒 Locked',
      },
      inputState: {
        uz: 'Timur: Kalit = HA, Parol = YO‘Q',
        ru: 'Тимур: Ключ = ДА, Пароль = НЕТ',
        en: 'Timur: Key = YES, Password = NO',
      },
    },
    options: {
      uz: ['🔒 Yo‘q, yopiq qoladi', '🚪 Ha, ochiladi', '🗝️ Yarim ochiladi'],
      ru: ['🔒 Нет, останется закрытой', '🚪 Да, откроется', '🗝️ Наполовину'],
      en: ['🔒 No, stays locked', '🚪 Yes, opens', '🗝️ Half opens'],
    },
    correctIndex: 0,
    explanation: {
      uz: 'VA shartida ikkalasi ham HA bo‘lishi kerak.',
      ru: 'Для «И» оба условия должны быть верны.',
      en: 'AND needs both conditions to be YES.',
    },
  },
  {
    id: 'g4-algo-debug',
    grade: 4,
    category: 'informatics',
    prompt: {
      uz: 'Qaysi qadam noto‘g‘ri joyda turibdi?',
      ru: 'Какой шаг стоит не на своём месте?',
      en: 'Which step is in the wrong place?',
    },
    visual: {
      kind: 'steps',
      steps: [
        { icon: '1️⃣', text: { uz: 'Suv quyish', ru: 'Налить воду', en: 'Pour water' } },
        { icon: '2️⃣', text: { uz: 'Choyni ichish', ru: 'Выпить чай', en: 'Drink tea' } },
        { icon: '3️⃣', text: { uz: 'Qaynatish va damlash', ru: 'Вскипятить и заварить', en: 'Boil & steep' } },
      ],
    },
    options: {
      uz: ['1-qadam (Suv quyish)', 'Hammasi to‘g‘ri', '2-qadam (Ichish)'],
      ru: ['Шаг 1 (Налить воду)', 'Всё верно', 'Шаг 2 (Выпить чай)'],
      en: ['Step 1 (Pour water)', 'All correct', 'Step 2 (Drink tea)'],
    },
    correctIndex: 2,
    explanation: {
      uz: 'Avval choyni damlash, keyin ichish kerak.',
      ru: 'Сначала чай заваривают, а потом пьют.',
      en: 'Steep the tea first, then drink it last.',
    },
  },
  {
    id: 'g4-cipher-mirror',
    grade: 4,
    category: 'cipher',
    prompt: {
      uz: 'Robot so‘zlarni teskari o‘qiydi. "KOD" ni u qanday o‘qiydi?',
      ru: 'Робот читает слова задом наперёд. Как он прочтёт «KOD»?',
      en: 'A robot reads words backwards. How does it read "CAT"?',
    },
    options: {
      uz: ['KOD', 'DOK', 'ODK'],
      ru: ['KOD', 'DOK', 'ODK'],
      en: ['CAT', 'TAC', 'ACT'],
    },
    correctIndex: 1,
    explanation: {
      uz: 'Harflarni oxiridan boshiga o‘qisak teskari so‘z chiqadi.',
      ru: 'Если прочитать с конца к началу, получится DOK.',
      en: 'Reading the letters from back to front gives TAC.',
    },
  },
  {
    id: 'g4-informatics-pixel',
    grade: 4,
    category: 'informatics',
    prompt: {
      uz: 'Ekrandagi rasmning eng kichik rangli nuqtasi nima deyiladi?',
      ru: 'Как называется самая маленькая цветная точка на экране?',
      en: 'What is the smallest colored dot on a screen called?',
    },
    options: {
      uz: ['Piksel (Pixel)', 'Vektor (Vector)', 'Bayt (Byte)'],
      ru: ['Пиксель (Pixel)', 'Вектор (Vector)', 'Байт (Byte)'],
      en: ['Pixel', 'Vector', 'Byte'],
    },
    correctIndex: 0,
    explanation: {
      uz: 'Rasmlar mayda piksellardan tashkil topadi.',
      ru: 'Изображение состоит из маленьких пикселей.',
      en: 'Images on screens are made of tiny pixels.',
    },
  },
];
