import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../data/questions';
import { I18N, LANGUAGE_OPTIONS } from '../data/i18n';
import { Grade, Language } from '../types/game';
import {
  createEmptySeenMap,
  deriveCharacterMood,
  evaluateAnswer,
  getQuestionsByGrade,
  parseInitialStateFromUrl,
  pickQuestionForGrade,
} from './gameLogic';

const LANGUAGES: Language[] = ['uz', 'ru', 'en'];
const GRADES: Grade[] = [1, 2, 3, 4];

test('every grade has at least 6 valid questions with complete translations', () => {
  for (const grade of GRADES) {
    const gradeQuestions = getQuestionsByGrade(grade);
    assert.ok(gradeQuestions.length >= 6, `Grade ${grade} should have >= 6 questions`);

    for (const q of gradeQuestions) {
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.uz.length);
      for (const lang of LANGUAGES) {
        assert.ok(q.prompt[lang].trim().length > 5, `${q.id} prompt missing for ${lang}`);
        assert.ok(
          q.explanation[lang].trim().length > 5,
          `${q.id} explanation missing for ${lang}`,
        );
        assert.equal(
          q.options[lang].length,
          q.options.uz.length,
          `${q.id} option count mismatch for ${lang}`,
        );
        for (const opt of q.options[lang]) {
          assert.ok(opt.trim().length > 0, `${q.id} empty option in ${lang}`);
        }
      }
    }
  }
  assert.ok(QUESTIONS.length >= 24);
});

test('correct choices are balanced across answer positions within each grade', () => {
  for (const grade of GRADES) {
    const counts = [0, 0, 0];
    for (const question of getQuestionsByGrade(grade)) {
      assert.equal(question.options.uz.length, counts.length, question.id);
      assert.ok(Number.isInteger(question.correctIndex) &&
        question.correctIndex >= 0 && question.correctIndex < counts.length, question.id);
      counts[question.correctIndex]++;
    }
    assert.ok(counts.every((count) => count > 0), `Grade ${grade}: ${counts}`);
    assert.ok(Math.max(...counts) - Math.min(...counts) <= 1, `Grade ${grade}: ${counts}`);
  }
});

test('a moved correct option stays aligned in all three languages', () => {
  const rain = QUESTIONS.find((question) => question.id === 'g2-condition-rain');
  assert.ok(rain);
  for (const lang of LANGUAGES) {
    const right = rain.options[lang].findIndex((option) => option.startsWith('☂️'));
    const wrong = rain.options[lang].findIndex((option) => option.startsWith('😎'));
    assert.ok(right >= 0 && wrong >= 0, lang);
    assert.equal(evaluateAnswer(rain, right).isCorrect, true, lang);
    assert.equal(evaluateAnswer(rain, wrong).isCorrect, false, lang);
  }
});

test('i18n dictionary covers all three languages completely', () => {
  assert.equal(LANGUAGE_OPTIONS.length, 3);
  for (const lang of LANGUAGES) {
    const dict = I18N[lang];
    assert.ok(dict.languageScreen.title.length > 0);
    assert.ok(dict.resultScreen.correctTitles.length >= 2);
    assert.ok(dict.resultScreen.incorrectTitles.length >= 2);
    assert.ok(dict.characterSpeech.idle.length >= 1);
    assert.ok(dict.characterSpeech.curious.length >= 1);
    assert.ok(dict.characterSpeech.happy.length >= 1);
    assert.ok(dict.characterSpeech.encouraging.length >= 1);
    assert.ok(dict.questionBank.openButton.length > 0);
    assert.ok(dict.questionBank.modalTitle.length > 0);
    assert.ok(dict.questionBank.totalBadge(24).length > 0);
    assert.ok(dict.questionBank.tryThisQuestion.length > 0);
    for (const g of GRADES) {
      assert.ok(dict.gradeScreen.gradeLabel(g).length > 0);
      assert.equal(getQuestionsByGrade(g).length, 6, `Grade ${g} should have 6 questions`);
    }
  }
});

test('pickQuestionForGrade does not repeat questions until pool is exhausted', () => {
  let seen = createEmptySeenMap();
  const grade1Total = getQuestionsByGrade(1).length;
  const pickedIds = new Set<string>();

  for (let i = 0; i < grade1Total; i++) {
    const { question, nextSeenMap } = pickQuestionForGrade(1, seen, () => 0);
    assert.equal(pickedIds.has(question.id), false, 'Should not repeat before exhausting pool');
    pickedIds.add(question.id);
    seen = nextSeenMap;
  }

  assert.equal(pickedIds.size, grade1Total);

  // Next pick wraps cleanly back around
  const { question: wrappedQuestion, nextSeenMap: wrappedSeen } = pickQuestionForGrade(
    1,
    seen,
    () => 0,
  );
  assert.equal(wrappedSeen[1].length, 1);
  assert.equal(wrappedSeen[1][0], wrappedQuestion.id);
});

test('evaluateAnswer distinguishes correct and incorrect choices', () => {
  const sample = QUESTIONS[0];
  const rightResult = evaluateAnswer(sample, sample.correctIndex);
  assert.equal(rightResult.isCorrect, true);
  assert.equal(rightResult.correctIndex, sample.correctIndex);

  const wrongIndex = (sample.correctIndex + 1) % sample.options.uz.length;
  const wrongResult = evaluateAnswer(sample, wrongIndex);
  assert.equal(wrongResult.isCorrect, false);
  assert.equal(wrongResult.selectedIndex, wrongIndex);
});

test('deriveCharacterMood maps phase and answer outcome accurately', () => {
  const sample = QUESTIONS[0];
  assert.equal(deriveCharacterMood('language', null), 'idle');
  assert.equal(deriveCharacterMood('grade', null), 'idle');
  assert.equal(deriveCharacterMood('question', null), 'curious');
  assert.equal(
    deriveCharacterMood('result', evaluateAnswer(sample, sample.correctIndex)),
    'happy',
  );
  assert.equal(
    deriveCharacterMood(
      'result',
      evaluateAnswer(sample, (sample.correctIndex + 1) % sample.options.uz.length),
    ),
    'encouraging',
  );
});

test('parseInitialStateFromUrl parses autostart query parameters safely', () => {
  assert.deepEqual(parseInitialStateFromUrl(''), {
    autostart: false,
    language: 'uz',
    grade: 1,
  });
  assert.deepEqual(parseInitialStateFromUrl('?autostart=1&lang=ru&grade=4'), {
    autostart: true,
    language: 'ru',
    grade: 4,
  });
  assert.deepEqual(parseInitialStateFromUrl('?autostart=1&lang=xx&grade=99'), {
    autostart: true,
    language: 'uz',
    grade: 1,
  });
});
