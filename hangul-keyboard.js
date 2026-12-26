const hangulInitials = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
const hangulVowels = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
const hangulFinals = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
const joinedVowels = {ㅗㅏ:'ㅘ',ㅗㅐ:'ㅙ',ㅗㅣ:'ㅚ',ㅜㅓ:'ㅝ',ㅜㅔ:'ㅞ',ㅜㅣ:'ㅟ',ㅡㅣ:'ㅢ'};
const joinedFinals = {ㄱㅅ:'ㄳ',ㄴㅈ:'ㄵ',ㄴㅎ:'ㄶ',ㄹㄱ:'ㄺ',ㄹㅁ:'ㄻ',ㄹㅂ:'ㄼ',ㄹㅅ:'ㄽ',ㄹㅌ:'ㄾ',ㄹㅍ:'ㄿ',ㄹㅎ:'ㅀ',ㅂㅅ:'ㅄ'};
function splitPairs(pairs) {
  return Object.fromEntries(Object.entries(pairs).map(([pair, joined]) => [joined, [...pair]]));
}
const splitVowels = splitPairs(joinedVowels);
const splitFinals = splitPairs(joinedFinals);
const hangulBase = 0xac00;
function decomposeHangul(letter) {
  const code = letter.charCodeAt(0) - hangulBase;
  if (!(code >= 0 && code < 11172)) return null;
  return [hangulInitials[Math.floor(code / 588)], hangulVowels[Math.floor(code / 28) % 21], hangulFinals[code % 28]];
}
function composeHangul(initial, vowel, final = '') {
  return String.fromCharCode(hangulBase + hangulInitials.indexOf(initial) * 588 +
    hangulVowels.indexOf(vowel) * 28 + hangulFinals.indexOf(final));
}
function editHangul(text, key) {
  const previous = text.at(-1) || '';
  const prefix = text.slice(0, -1);
  const syllable = decomposeHangul(previous);
  if (key === 'Backspace') {
    if (!syllable) return [...text].slice(0, -1).join('');
    const [initial, vowel, final] = syllable;
    if (final) return prefix + composeHangul(initial, vowel, splitFinals[final]?.[0] || '');
    if (splitVowels[vowel]) return prefix + composeHangul(initial, splitVowels[vowel][0]);
    return prefix + initial;
  }
  if (key === 'Space') return text + ' ';
  if (hangulVowels.includes(key)) {
    if (!syllable) {
      if (hangulInitials.includes(previous)) return prefix + composeHangul(previous, key);
      return joinedVowels[previous + key] ? prefix + joinedVowels[previous + key] : text + key;
    }
    const [initial, vowel, final] = syllable;
    if (final) {
      const [remaining, carried] = splitFinals[final] || ['', final];
      return prefix + composeHangul(initial, vowel, remaining) + composeHangul(carried, key);
    }
    const combined = joinedVowels[vowel + key];
    return combined ? prefix + composeHangul(initial, combined) : text + key;
  }
  if (!hangulInitials.includes(key)) return text;
  if (!syllable) return text + key;
  const [initial, vowel, final] = syllable;
  const combined = final ? joinedFinals[final + key] : key;
  if (combined && hangulFinals.includes(combined)) return prefix + composeHangul(initial, vowel, combined);
  return text + key;
}

function bindHangulKeyboard({ keyboard, field, canType, mapLatin = false, onSpace }) {
  const rows = [
    ['qwertyuiop', 'ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ', 'ㅃㅉㄸㄲㅆㅛㅕㅑㅒㅖ'],
    ['asdfghjkl', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ'],
    ['zxcvbnm', 'ㅋㅌㅊㅍㅠㅜㅡ', 'ㅋㅌㅊㅍㅠㅜㅡ']
  ];
  const keys = [];
  let shifted = false;
  const makeKey = (parent, label, action) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'hangul-key';
    button.textContent = label;
    button.addEventListener('click', action);
    parent.append(button);
    return button;
  };
  const setShift = active => {
    shifted = active;
    shift.setAttribute('aria-pressed', String(active));
    for (const item of keys) {
      item.button.firstElementChild.textContent = active ? item.upper : item.lower;
    }
  };
  const type = key => {
    if (!canType()) return;
    const start = field.selectionStart ?? field.value.length;
    const end = field.selectionEnd ?? start;
    const before = field.value.slice(0, start);
    const after = field.value.slice(end);
    const updated = key === 'Backspace' && start !== end ? before : editHangul(before, key);
    if (field.maxLength >= 0 && updated.length + after.length > field.maxLength) return;
    field.value = updated + after;
    field.setSelectionRange(updated.length, updated.length);
    field.dispatchEvent(new Event('input', { bubbles: true }));
    if (shifted) setShift(false);
  };
  for (const [latin, lower, upper] of rows) {
    const row = document.createElement('div');
    row.className = 'hangul-row';
    row.style.setProperty('--keys', latin.length);
    keyboard.append(row);
    [...latin].forEach((letter, index) => {
      const button = makeKey(row, '', () => type(shifted ? upper[index] : lower[index]));
      const jamo = document.createElement('span');
      jamo.textContent = lower[index];
      const latinLabel = document.createElement('small');
      latinLabel.textContent = letter.toUpperCase();
      latinLabel.setAttribute('aria-hidden', 'true');
      button.append(jamo, latinLabel);
      keys.push({ button, letter, lower: lower[index], upper: upper[index] });
    });
  }
  const controls = document.createElement('div');
  controls.className = 'hangul-controls';
  keyboard.append(controls);
  const shift = makeKey(controls, '⇧ Shift', () => setShift(!shifted));
  makeKey(controls, onSpace ? '스페이스' : '띄어쓰기', onSpace || (() => type('Space')));
  makeKey(controls, '⌫ 지우기', () => type('Backspace'));
  if (mapLatin) {
    field.addEventListener('keydown', event => {
      if (event.isComposing || event.keyCode === 229 || event.ctrlKey || event.metaKey || event.altKey || !canType()) return;
      const item = keys.find(key => key.letter === event.key.toLowerCase());
      if (!item && event.key !== 'Backspace') return;
      event.preventDefault();
      if (item) type(event.shiftKey || shifted ? item.upper : item.lower);
      else type('Backspace');
    });
  }
  setShift(false);
  return () => setShift(false);
}
