// Index files contain Korean dictionary headwords, grouped by initial consonant.
const dictionaryIndexes = new Map();
const dictionaryWordPattern = /^[가-힣]{1,30}$/u;

function dictionaryGroup(firstLetter) {
  const index = Math.floor((firstLetter.charCodeAt(0) - 0xac00) / 588);
  if (index < 0 || index > 18 || !Number.isFinite(index)) return Promise.resolve(new Map());
  if (!dictionaryIndexes.has(index)) {
    dictionaryIndexes.set(index, (async () => {
      const abort = new AbortController();
      const timeout = setTimeout(() => abort.abort(), 6000);
      try {
        const response = await fetch(`dictionary/${index}.txt`, { signal: abort.signal });
        if (!response.ok) throw new Error('Dictionary index unavailable');
        const words = new Map();
        for (const word of (await response.text()).split('\n')) {
          if (!dictionaryWordPattern.test(word)) continue;
          if (!words.has(word[0])) words.set(word[0], new Set());
          words.get(word[0]).add(word);
        }
        return words;
      } catch (error) {
        dictionaryIndexes.delete(index);
        throw error;
      } finally {
        clearTimeout(timeout);
      }
    })());
  }
  return dictionaryIndexes.get(index);
}

async function dictionaryHas(word) {
  return (await dictionaryGroup(word[0])).get(word[0])?.has(word) ?? false;
}

function dictionaryEntry(word) {
  return { word, emoji: '🔤', category: '사전 단어' };
}

async function dictionaryContinuations(letter, excluded) {
  const words = (await dictionaryGroup(letter)).get(letter) || [];
  return [...words].filter(word => !excluded.has(word)).map(dictionaryEntry);
}
