// Compare the keys used to make a syllable. During 사과, for example, 삭 is a valid intermediate step.
function practiceKeys(text) {
  return [...text.normalize('NFC')].flatMap(letter => {
    const syllable = decomposeHangul(letter);
    if (!syllable) return [letter];
    const [initial, vowel, final] = syllable;
    return [initial, ...(splitVowels[vowel] || [vowel]), ...(splitFinals[final] || [final])];
  }).join('');
}

function practiceSequence(linked, previousStart) {
  const pool = shuffled(WORDS.filter(entry => (entry.tier || 1) === 1 || entry.category === '추가 단어'));
  const pictured = pool.filter(entry => artwork.has(entry.word) || entry.image);
  if (!linked) return pictured.slice(0, 5);

  const example = ['사과', '과자', '자동차', '차표', '표범'].map(name => wordsByName.get(name));
  if (!previousStart && example.every(Boolean)) return example;
  function extend(sequence) {
    if (sequence.length === 5) return sequence;
    const required = last(sequence.at(-1).word);
    const options = byFirst.get(required) || [];
    for (const entry of shuffled(options)) {
      if ((entry.tier || 1) > 1 || sequence.includes(entry)) continue;
      const result = extend([...sequence, entry]);
      if (result) return result;
    }
  }
  for (const entry of pictured) {
    if (entry.word === previousStart) continue;
    const result = extend([entry]);
    if (result) return result;
  }
  return example;
}

function createTypingPractice(section) {
  const field = section.querySelector('#typingInput');
  const keyboard = section.querySelector('#typingPad');
  const feedback = section.querySelector('#typingFeedback');
  const target = section.querySelector('#typingTarget');
  const modes = [...section.querySelectorAll('[data-practice]')];
  const submit = section.querySelector('#typingCheck');
  let linked = true;
  let sequence = [];
  let position = 0;
  let composing = false;
  const resetShift = bindHangulKeyboard({
    keyboard, field, mapLatin: true,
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
    else if (!next) feedback.textContent = '다 썼어요! 확인이나 엔터를 눌러요.';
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
    composing = false;
    resetShift();
    showKeyHint();
    field.focus({ preventScroll: true });
  }

  function startRound() {
    stopSpeech();
    sequence = practiceSequence(linked, sequence[0]?.word);
    position = 0;
    section.querySelector('#typingProgress').value = 0;
    section.querySelector('#typingExercise').classList.remove('hidden');
    section.querySelector('#typingDone').classList.add('hidden');
    displayWord();
  }

  field.addEventListener('compositionstart', () => { composing = true; });
  field.addEventListener('compositionend', () => {
    composing = false;
    showKeyHint();
  });
  field.addEventListener('input', showKeyHint);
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
    section.querySelector('#typingProgress').value = position;
    if (position < sequence.length) {
      displayWord();
      feedback.textContent = '잘했어요! ' + feedback.textContent;
      return;
    }
    section.querySelector('#typingExercise').classList.add('hidden');
    section.querySelector('#typingCount').textContent = '5 / 5';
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
    open() {
      if (!sequence.length) startRound();
      else if (sequence[position]) field.focus({ preventScroll: true });
      else section.querySelector('#typingAgain').focus({ preventScroll: true });
    }
  };
}
