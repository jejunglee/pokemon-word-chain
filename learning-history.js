function createLearningHistory(section) {
  const prefix = 'word-chain:learning:v1:';
  const learnerSelect = section.querySelector('#learningLearner');
  const learnerSearch = section.querySelector('#learningSearch');
  const learnerPicker = section.querySelector('#learningPicker');
  const empty = section.querySelector('#learningEmpty');
  const recordsPanel = section.querySelector('#learningRecords');
  const totals = section.querySelector('#learningTotals');
  const games = section.querySelector('#learningGames');
  const date = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'medium', timeStyle: 'short' });
  const methods = { choice: '카드', type: '타자', voice: '말하기' };
  let preferredLearner = '';

  const searchableName = name => name.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('ko');

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function readRecords() {
    const records = [];
    const storage = window.localStorage;
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i);
      if (!key?.startsWith(prefix)) continue;
      try {
        const record = JSON.parse(storage.getItem(key));
        if (record && typeof record.learner === 'string' && Number.isFinite(record.started) && Array.isArray(record.words)) {
          records.push(record);
        }
      } catch {
        // A damaged game record does not prevent access to the others.
      }
    }
    return records.sort((a, b) => b.started - a.started);
  }

  function gameDetails(record) {
    const details = element('details');
    details.className = 'learning-game';
    const dateLabel = date.format(record.started);
    details.append(element('summary', `${dateLabel} · ${record.partner} · ${record.words.length}단어`));
    const metadata = [`학생 ${record.level}단계`, `컴퓨터 ${record.ai}단계`, `점수 ${record.words.length} 대 ${record.computerScore}`, `다시 시도 ${record.wrongAttempts}회`, `힌트 ${record.hintsOpened}회`];
    if (record.level === 'C') metadata.push(`시간 초과 ${record.timedOut}회`);
    details.append(element('p', metadata.join(' · ')));
    if (!record.words.length) {
      details.append(element('p', '이 게임에서 아직 맞힌 단어가 없어요.'));
      return details;
    }
    details.append(element('h4', '학생이 이은 단어'));
    const list = element('ul');
    list.className = 'learning-words';
    for (const word of record.words) {
      const item = element('li', word.text);
      if (Object.hasOwn(methods, word.method)) item.append(element('small', methods[word.method]));
      list.append(item);
    }
    details.append(list);
    return details;
  }

  function refresh() {
    let records;
    try {
      records = readRecords();
    } catch {
      empty.textContent = '이 브라우저에서 저장된 학습 기록을 읽을 수 없어요.';
      empty.classList.remove('hidden');
      recordsPanel.classList.add('hidden');
      learnerPicker.classList.add('hidden');
      return;
    }
    const query = searchableName(learnerSearch.value);
    const matchingRecords = records.filter(record => searchableName(record.learner).includes(query));
    const learners = [...new Set(matchingRecords.map(record => record.learner))].sort((a, b) => a.localeCompare(b, 'ko'));
    learnerSelect.replaceChildren(...learners.map(name => new Option(name, name)));
    const hasMatches = learners.length > 0;
    empty.classList.toggle('hidden', hasMatches);
    recordsPanel.classList.toggle('hidden', !hasMatches);
    learnerPicker.classList.toggle('hidden', !hasMatches);
    if (!hasMatches) {
      empty.textContent = records.length
        ? '검색한 이름과 일치하는 학생이 없어요.'
        : '아직 학습 기록이 없어요. 시작 화면에서 이름이나 별명을 입력하고 게임을 해 보세요.';
      return;
    }
    const exact = query && learners.find(name => searchableName(name) === query);
    const selected = learners.includes(preferredLearner) ? preferredLearner : exact || matchingRecords[0].learner;
    learnerSelect.value = selected;
    const sessions = records.filter(record => record.learner === selected);
    const counts = [
      ['참여한 게임', `${sessions.length}판`],
      ['이은 단어', `${sessions.reduce((sum, record) => sum + record.words.length, 0)}개`],
      ['다시 시도', `${sessions.reduce((sum, record) => sum + record.wrongAttempts, 0)}회`],
      ['힌트 사용', `${sessions.reduce((sum, record) => sum + record.hintsOpened, 0)}회`]
    ];
    totals.replaceChildren(...counts.map(([label, count]) => {
      const card = element('div');
      card.append(element('dt', label), element('dd', count));
      return card;
    }));
    games.replaceChildren(...sessions.map(gameDetails));
    games.firstElementChild.open = true;
  }

  learnerSelect.addEventListener('change', () => {
    preferredLearner = learnerSelect.value;
    refresh();
  });
  learnerSearch.addEventListener('input', () => {
    preferredLearner = '';
    refresh();
  });
  window.addEventListener('storage', event => {
    if ((event.key === null || event.key.startsWith(prefix)) && section.classList.contains('active')) refresh();
  });
  return {
    refresh,
    chooseLearner(name) {
      preferredLearner = name;
      learnerSearch.value = '';
    },
    save(id, record) {
      try {
        window.localStorage.setItem(prefix + id, JSON.stringify(record));
      } catch {
        return false;
      }
      if (section.classList.contains('active')) refresh();
      return true;
    }
  };
}
