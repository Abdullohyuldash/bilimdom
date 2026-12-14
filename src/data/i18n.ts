import { CharacterMood, Grade, Language } from '../types/game';

export interface UIStrings {
  appName: string;
  characterName: string;
  languageScreen: {
    title: string;
  };
  gradeScreen: {
    title: string;
    backToLanguage: string;
    gradeLabel: (grade: Grade) => string;
  };
  questionScreen: {
    gradeHeader: (grade: Grade) => string;
    changeGrade: string;
  };
  resultScreen: {
    correctBadge: string;
    incorrectBadge: string;
    correctTitles: string[];
    incorrectTitles: string[];
    restartButton: string;
    autoReturnHint: (seconds: number) => string;
  };
  questionBank: {
    openButton: string;
    modalTitle: string;
    closeLabel: string;
    totalBadge: (count: number) => string;
    tryThisQuestion: string;
  };
  characterSpeech: Record<CharacterMood, string[]>;
  soundOn: string;
  soundOff: string;
}

export const LANGUAGE_OPTIONS: Array<{
  code: Language;
  nativeName: string;
}> = [
  { code: 'uz', nativeName: 'O‘zbekcha' },
  { code: 'ru', nativeName: 'Русский' },
  { code: 'en', nativeName: 'English' },
];

export const I18N: Record<Language, UIStrings> = {
  uz: {
    appName: 'Bilimdon',
    characterName: 'Bilimdon',
    languageScreen: {
      title: 'Tilni tanla',
    },
    gradeScreen: {
      title: 'Sinfingni tanla',
      backToLanguage: 'Orqaga',
      gradeLabel: (grade) => `${grade}-sinf`,
    },
    questionScreen: {
      gradeHeader: (grade) => `${grade}-sinf`,
      changeGrade: 'Orqaga',
    },
    resultScreen: {
      correctBadge: 'TO‘G‘RI!',
      incorrectBadge: 'NOTO‘G‘RI',
      correctTitles: [
        'Barakalla! Ajoyib topding!',
        'Zo‘r natija! Ofarin!',
        'Qoyil! Juda to‘g‘ri!',
      ],
      incorrectTitles: [
        'Hechqisi yo‘q, yana urinib ko‘ramiz!',
        'Yaxshi harakat! Sen albatta uddalaysan!',
      ],
      restartButton: 'Yana boshlash',
      autoReturnHint: (s) => `${s} s`,
    },
    questionBank: {
      openButton: 'Savollar',
      modalTitle: 'Barcha savollar',
      closeLabel: 'Yopish',
      totalBadge: (n) => `${n} ta savol`,
      tryThisQuestion: 'Sinash',
    },
    characterSpeech: {
      idle: ['Salom! Qani boshlaymiz!'],
      curious: ['Qani, o‘ylab ko‘r-chi!'],
      happy: ['Barakalla! Uraaa!'],
      encouraging: ['Hechqisi yo‘q, uddalaysan!'],
    },
    soundOn: 'Ovoz yoqilgan',
    soundOff: 'Ovoz o‘chirilgan',
  },
  ru: {
    appName: 'Bilimdon',
    characterName: 'Билимдон',
    languageScreen: {
      title: 'Выбери язык',
    },
    gradeScreen: {
      title: 'Выбери класс',
      backToLanguage: 'Назад',
      gradeLabel: (grade) => `${grade}-класс`,
    },
    questionScreen: {
      gradeHeader: (grade) => `${grade}-класс`,
      changeGrade: 'Назад',
    },
    resultScreen: {
      correctBadge: 'ВЕРНО!',
      incorrectBadge: 'НЕВЕРНО',
      correctTitles: [
        'Молодец! Отлично!',
        'Браво! Всё верно!',
        'Умница! Так держать!',
      ],
      incorrectTitles: [
        'Ничего страшного, попробуем ещё раз!',
        'Хорошая попытка! У тебя всё получится!',
      ],
      restartButton: 'Играть снова',
      autoReturnHint: (s) => `${s} с`,
    },
    questionBank: {
      openButton: 'Вопросы',
      modalTitle: 'Все вопросы',
      closeLabel: 'Закрыть',
      totalBadge: (n) => `${n} вопросов`,
      tryThisQuestion: 'Открыть',
    },
    characterSpeech: {
      idle: ['Привет! Давай начнём!'],
      curious: ['Подумай, какой ответ?'],
      happy: ['Ура! Молодец!'],
      encouraging: ['Не переживай, получится!'],
    },
    soundOn: 'Звук включён',
    soundOff: 'Звук выключен',
  },
  en: {
    appName: 'Bilimdon',
    characterName: 'Bilimdon',
    languageScreen: {
      title: 'Choose language',
    },
    gradeScreen: {
      title: 'Pick your grade',
      backToLanguage: 'Back',
      gradeLabel: (grade) => `Grade ${grade}`,
    },
    questionScreen: {
      gradeHeader: (grade) => `Grade ${grade}`,
      changeGrade: 'Back',
    },
    resultScreen: {
      correctBadge: 'CORRECT!',
      incorrectBadge: 'TRY AGAIN',
      correctTitles: [
        'Awesome! You got it!',
        'Great job! Well done!',
        'Bravo! Spot on!',
      ],
      incorrectTitles: [
        'No worries, let’s try again!',
        'Nice try! You’ve got this!',
      ],
      restartButton: 'Play Again',
      autoReturnHint: (s) => `${s}s`,
    },
    questionBank: {
      openButton: 'Questions',
      modalTitle: 'All Questions',
      closeLabel: 'Close',
      totalBadge: (n) => `${n} questions`,
      tryThisQuestion: 'Play',
    },
    characterSpeech: {
      idle: ['Hi! Ready to play?'],
      curious: ['Hmm, which one is right?'],
      happy: ['Hooray! Awesome!'],
      encouraging: ['Good try! Keep going!'],
    },
    soundOn: 'Sound on',
    soundOff: 'Sound off',
  },
};
