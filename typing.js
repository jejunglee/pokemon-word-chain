// Compare the keys used to make a syllable. During 사과, for example, 삭 is a valid intermediate step.
function practiceKeys(text) {
  return [...text.normalize('NFC')].flatMap(letter => {
    const syllable = decomposeHangul(letter);
    if (!syllable) return [letter];
    const [initial, vowel, final] = syllable;
    return [initial, ...(splitVowels[vowel] || [vowel]), ...(splitFinals[final] || [final])];
  }).join('');
}

function practiceSequence(linked, previousStart, count) {
  const pool = shuffled(WORDS.filter(entry => (entry.tier || 1) === 1 || entry.category === '추가 단어'));
  const pictured = pool.filter(entry => artwork.has(entry.word) || entry.image);
  if (!linked) return pictured.slice(0, count);

  const example = ['사과', '과자', '자동차', '차표', '표범'].map(name => wordsByName.get(name));
  if (!previousStart && count <= example.length && example.every(Boolean)) return example.slice(0, count);
  // Limit backtracking for long rounds, then use the known route from 사과 in word-list order.
  let remaining = 4000;
  function extend(sequence, randomize) {
    if (sequence.length === count) return sequence;
    if (remaining-- <= 0) return;
    const required = last(sequence.at(-1).word);
    const options = byFirst.get(required) || [];
    for (const entry of randomize ? shuffled(options) : options) {
      if ((entry.tier || 1) > 1 || sequence.includes(entry)) continue;
      const result = extend([...sequence, entry], randomize);
      if (result) return result;
    }
  }
  for (const entry of pictured) {
    if (remaining <= 0) break;
    if (entry.word === previousStart) continue;
    const result = extend([entry], true);
    if (result) return result;
  }
  remaining = 5000;
  return extend([example[0]], false);
}

function createPracticeStats() {
  let previous = '';
  let typed = 0;
  let correct = 0;
  let elapsed = 0;
  let runningSince = null;

  function pause() {
    if (runningSince === null) return;
    elapsed += performance.now() - runningSince;
    runningSince = null;
  }
  function resume() {
    if (typed && runningSince === null && !document.hidden) runningSince = performance.now();
  }
  function record(value, expected) {
    const actual = practiceKeys(value);
    // Only score the inserted part. Backspace and IME commits can repeat the same keys.
    let start = 0;
    while (start < previous.length && previous[start] === actual[start]) start++;
    let suffix = 0;
    while (suffix < Math.min(previous.length, actual.length) - start &&
           previous.at(-1 - suffix) === actual.at(-1 - suffix)) suffix++;
    for (let index = start; index < actual.length - suffix; index++) {
      typed++;
      if (actual[index] === expected[index]) correct++;
    }
    previous = actual;
    resume();
  }
  function finish(sequence) {
    pause();
    const seconds = Math.max(1, elapsed / 1000);
    const completedKeys = sequence.reduce((sum, entry) => sum + practiceKeys(entry.word).length, 0);
    return {
      accuracy: typed ? Number((100 * correct / typed).toFixed(1)) : 0,
      speed: Math.round(60000 * completedKeys / Math.max(1000, elapsed)),
      seconds: Math.round(seconds), correct, typed
    };
  }
  return { pause, resume, record, finish, nextWord() { previous = ''; } };
}

function createTypingPractice(section) {
  const field = section.querySelector('#typingInput');
  const keyboard = section.querySelector('#typingPad');
  const feedback = section.querySelector('#typingFeedback');
  const target = section.querySelector('#typingTarget');
  const modes = [...section.querySelectorAll('[data-practice]')];
  const submit = section.querySelector('#typingCheck');
  const goal = section.querySelector('#typingGoal');
  const progress = section.querySelector('#typingProgress');
  for (let count = 1; count <= 50; count++) goal.add(new Option(count + '개', count));
  goal.value = '5';
  let linked = true;
  let sequence = [];
  let position = 0;
  let composing = false;
  let stats = createPracticeStats();
  function confirmWord() {
    if (position >= sequence.length) return;
    if (composing) field.blur();
    section.querySelector('#typingForm').requestSubmit();
  }
  const resetShift = bindHangulKeyboard({
    keyboard, field, mapLatin: true,
    onSpace: confirmWord,
    canType: () => section.classList.contains('active') && position < sequence.length && !composing
  });
  const letterKeys = [...keyboard.querySelectorAll('.hangul-row button')];
  const shiftKey = keyboard.querySelector('[aria-pressed]');
  const eraseKey = keyboard.querySelector('.hangul-controls button:last-child');

  function showKeyHint() {
    if (composing || !sequence[position]) return;
    const expected = practiceKeys(sequence[position].word);
    const actual = practiceKeys(field.value);
    const next = expected[actual.length];
    const matches = expected.startsWith(actual);
    let suggestion = null;
    if (!matches) suggestion = eraseKey;
    else if (next) suggestion = letterKeys.find(key => key.firstElementChild.textContent === next) || shiftKey;
    keyboard.querySelector('.next-key')?.classList.remove('next-key');
    suggestion?.classList.add('next-key');
    submit.classList.toggle('typing-ready', matches && !next);
    field.setAttribute('aria-invalid', String(!matches));
    if (!matches) feedback.textContent = '잘못 친 글자를 지우고 다시 써요.';
    else if (!next) feedback.textContent = '다 썼어요! 스페이스바, 엔터, 확인 중 하나를 눌러요.';
    else if (suggestion === shiftKey) feedback.textContent = 'Shift를 누른 뒤 ‘' + next + '’ 키를 눌러요.';
    else feedback.textContent = '다음 글쇠는 ‘' + next + '’예요.';
  }

  function displayWord() {
    const entry = sequence[position];
    const previous = sequence[position - 1];
    const lead = section.querySelector('#typingLead');
    lead.replaceChildren();
    target.replaceChildren();
    if (linked && previous) {
      const shared = last(previous.word);
      const earlier = document.createElement('mark');
      const start = document.createElement('mark');
      earlier.textContent = start.textContent = shared;
      lead.append(previous.word.slice(0, -1), earlier, ' →');
      target.append(start, entry.word.slice(1));
    } else {
      lead.textContent = linked ? '첫 낱말' : entry.category;
      target.textContent = entry.word;
    }
    section.querySelector('#typingPicture').innerHTML = visual(entry);
    section.querySelector('#typingCount').textContent = (position + 1) + ' / ' + sequence.length;
    field.value = '';
    stats.nextWord();
    composing = false;
    resetShift();
    showKeyHint();
    field.focus({ preventScroll: true });
  }

  function startRound() {
    stopSpeech();
    sequence = practiceSequence(linked, sequence[0]?.word, Number(goal.value));
    position = 0;
    stats = createPracticeStats();
    progress.max = sequence.length;
    progress.value = 0;
    section.querySelector('#typingExercise').classList.remove('hidden');
    section.querySelector('#typingDone').classList.add('hidden');
    displayWord();
  }

  field.addEventListener('compositionstart', () => { composing = true; });
  function trackInput() {
    if (!sequence[position] || !section.classList.contains('active')) return;
    stats.record(field.value, practiceKeys(sequence[position].word));
    showKeyHint();
  }
  field.addEventListener('compositionend', () => {
    composing = false;
    trackInput();
  });
  field.addEventListener('input', trackInput);
  field.addEventListener('keydown', event => {
    if (event.code !== 'Space' && event.key !== ' ') return;
    event.preventDefault();
    if (!event.repeat) confirmWord();
  });
  keyboard.addEventListener('click', event => {
    showKeyHint();
    if (event.detail) field.focus({ preventScroll: true });
  });
  section.querySelector('#typingForm').addEventListener('submit', event => {
    event.preventDefault();
    if (composing || !sequence[position] || !section.classList.contains('active')) return;
    if (field.value.normalize('NFC') !== sequence[position].word) {
      feedback.textContent = '위에 있는 낱말과 똑같이 써 봐요.';
      field.focus({ preventScroll: true });
      return;
    }
    stopSpeech();
    position++;
    progress.value = position;
    if (position < sequence.length) {
      displayWord();
      feedback.textContent = '잘했어요! ' + feedback.textContent;
      return;
    }
    const result = stats.finish(sequence);
    section.querySelector('#typingExercise').classList.add('hidden');
    section.querySelector('#typingCount').textContent = position + ' / ' + sequence.length;
    section.querySelector('#typingSuccess').textContent = position + '개 낱말을 모두 썼어요!';
    section.querySelector('#typingAccuracy').textContent = result.accuracy + '%';
    section.querySelector('#typingSpeed').textContent = result.speed + '타/분';
    section.querySelector('#typingTime').textContent = result.seconds < 60
      ? result.seconds + '초'
      : Math.floor(result.seconds / 60) + '분 ' + result.seconds % 60 + '초';
    section.querySelector('#typingScoreNote').textContent =
      '입력한 ' + result.typed + '타 중 ' + result.correct + '타를 맞게 쳤어요. 속도는 완성한 낱말의 자음과 모음으로 계산해요.';
    section.querySelector('#typingReview').textContent = sequence.map(entry => entry.word).join(linked ? ' → ' : ' · ');
    section.querySelector('#typingDone').classList.remove('hidden');
    section.querySelector('#typingSuccess').focus();
  });
  section.querySelector('#typingListen').addEventListener('click', () => {
    speak(sequence[position]?.word);
    field.focus({ preventScroll: true });
  });
  section.querySelector('#typingReset').addEventListener('click', startRound);
  section.querySelector('#typingAgain').addEventListener('click', startRound);
  goal.addEventListener('change', startRound);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stats.pause();
    else if (section.classList.contains('active') && sequence[position]) stats.resume();
  });
  for (const button of modes) {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true' && sequence[position]) {
        field.focus({ preventScroll: true });
        return;
      }
      linked = button.dataset.practice === 'chain';
      for (const mode of modes) mode.setAttribute('aria-pressed', String(mode === button));
      startRound();
    });
  }
  return {
    pause() { stats.pause(); },
    open() {
      if (!sequence.length) startRound();
      else if (sequence[position]) {
        stats.resume();
        field.focus({ preventScroll: true });
      }
      else section.querySelector('#typingAgain').focus({ preventScroll: true });
    }
  };
}
