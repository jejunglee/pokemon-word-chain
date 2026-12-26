const WORDS = [
['사과','🍎','음식'],['과자','🍪','음식'],['과일','🍎','음식'],['과학','🔬','학교'],['자동차','🚗','탈것'],['자전거','🚲','탈것'],['자두','🟣','음식'],['자라','🐢','동물'],['자석','🧲','생활'],['차표','🎫','생활'],['차도','🛣️','장소'],['차례','🧍','생활'],['표범','🐆','동물'],['표지','📕','학교'],['표고버섯','🍄','음식'],['일기','📔','학교'],['일요일','📅','생활'],['기차','🚆','탈것'],['기타','🎸','생활'],['기름','🫗','음식'],['기둥','🏛️','생활'],['기린','🦒','동물'],['타조','🪶','동물'],['타이어','🛞','탈것'],['조끼','🦺','생활'],['조개','🐚','동물'],['조각','🧩','생활'],['개미','🐜','동물'],['개나리','🌼','자연'],['개구리','🐸','동물'],['미역','🌿','음식'],['미소','😊','사람'],['미술','🎨','학교'],['리본','🎀','생활'],['리코더','🪈','학교'],['라디오','📻','생활'],['라면','🍜','음식'],['면도기','🪒','생활'],['면봉','🧼','생활'],['도마','🔪','생활'],['도서관','📚','장소'],['도토리','🌰','자연'],['도로','🛣️','장소'],['마차','🐴','탈것'],['마늘','🧄','음식'],['마이크','🎤','생활'],['무지개','🌈','자연'],['무릎','🦵','사람'],['무궁화','🌺','자연'],['지우개','🧽','학교'],['지갑','👛','생활'],['지구','🌍','자연'],['지붕','🏠','생활'],['지도','🗺️','학교'],['우산','☂️','생활'],['우유','🥛','음식'],['우체국','📮','장소'],['우주','🚀','자연'],['산토끼','🐇','동물'],['산책','🚶','생활'],['산불','🔥','자연'],['토끼','🐰','동물'],['토마토','🍅','음식'],['토요일','📅','생활'],['유리','🪟','생활'],['유모차','👶','탈것'],['유치원','🏫','장소'],['유자','🍋','음식'],['원숭이','🐒','동물'],['원반','🥏','생활'],['원피스','👗','생활'],['반지','💍','생활'],['반달','🌙','자연'],['반찬','🍱','음식'],['달력','📅','생활'],['달걀','🥚','음식'],['달팽이','🐌','동물'],['이불','🛏️','생활'],['이빨','🦷','사람'],['이마','🙂','사람'],['이모','👩','사람'],['이슬','💧','자연'],['불고기','🥩','음식'],['불꽃','🎆','자연'],['불가사리','⭐','동물'],['고래','🐋','동물'],['고구마','🍠','음식'],['고양이','🐈','동물'],['고무신','👟','생활'],['고추','🌶️','음식'],['신발','👟','생활'],['신문','📰','생활'],['신호등','🚦','생활'],['발가락','🦶','사람'],['발자국','👣','생활'],['레몬','🍋','음식'],['레고','🧱','생활'],['나무','🌳','자연'],['나비','🦋','동물'],['나팔','📯','생활'],['나침반','🧭','생활'],['나물','🥬','음식'],['비누','🧼','생활'],['비행기','✈️','탈것'],['비둘기','🕊️','동물'],['비빔밥','🍚','음식'],['누나','👧','사람'],['누룽지','🍘','음식'],['파도','🌊','자연'],['파리','🪰','동물'],['파프리카','🫑','음식'],['바나나','🍌','음식'],['바다','🌊','자연'],['바구니','🧺','생활'],['바지','👖','생활'],['바람','💨','자연'],['다리','🦵','사람'],['다이아몬드','💎','자연'],['드럼','🥁','생활'],['드레스','👗','생활'],['가방','🎒','학교'],['가위','✂️','학교'],['가게','🏪','장소'],['가마솥','🍲','생활'],['방울','🔔','생활'],['방아','🪵','생활'],['울타리','🪵','생활'],['구두','👞','생활'],['구름','☁️','자연'],['구슬','🔵','생활'],['구급차','🚑','탈것'],['두부','⬜','음식'],['두루미','🦩','동물'],['두더지','🦫','동물'],['부채','🪭','생활'],['부엉이','🦉','동물'],['부모','👨‍👩‍👧','사람'],['소나무','🌲','자연'],['소방차','🚒','탈것'],['소금','🧂','음식'],['소라','🐚','동물'],['소파','🛋️','생활'],['물고기','🐟','동물'],['물개','🦭','동물'],['물감','🎨','학교'],['물방울','💧','자연'],['감자','🥔','음식'],['감나무','🌳','자연'],['감기','🤧','생활'],['해바라기','🌻','자연'],['해님','☀️','자연'],['해파리','🪼','동물'],['장미','🌹','자연'],['장갑','🧤','생활'],['장화','🥾','생활'],['장난감','🧸','생활'],['화분','🪴','자연'],['화장실','🚻','장소'],['화요일','📅','생활'],['분필','🖍️','학교'],['분수','⛲','장소'],['필통','🖊️','학교'],['필기구','✏️','학교'],['통나무','🪵','자연'],['수박','🍉','음식'],['수건','🧻','생활'],['수영','🏊','생활'],['수저','🥄','생활'],['박수','👏','사람'],['박물관','🏛️','장소'],['저금통','🐷','생활'],['저고리','👘','생활'],['음악','🎵','생활'],['음식','🍽️','음식'],['악어','🐊','동물'],['악기','🎺','생활'],['어린이','🧒','사람'],['어항','🐠','생활'],['어깨','💪','사람'],['배추','🥬','음식'],['배꼽','👶','사람'],['배낭','🎒','생활'],['추리','🔍','생활'],['연필','✏️','학교'],['연꽃','🪷','자연'],['연두부','⬜','음식'],['꽃게','🦀','동물'],['꽃병','🏺','생활'],['병원','🏥','장소'],['병아리','🐥','동물'],['치마','👗','생활'],['치약','🪥','생활'],['치즈','🧀','음식'],['약국','💊','장소'],['약사','🧑‍⚕️','사람'],['국자','🥄','생활'],['국수','🍜','음식'],['국기','🇰🇷','생활'],['호랑이','🐯','동물'],['호두','🌰','음식'],['호박','🎃','음식'],['호수','🏞️','자연'],['돼지','🐷','동물'],['오리','🦆','동물'],['오이','🥒','음식'],['오징어','🦑','동물'],['아기','👶','사람'],['학교','🏫','장소'],['교실','🧑‍🏫','장소'],['교통','🚌','탈것'],['교과서','📘','학교'],['서울','🏙️','장소'],['선물','🎁','생활'],['문어','🐙','동물'],['문구','✏️','학교'],['친구','🧑‍🤝‍🧑','사람'],['시계','🕐','생활'],['시소','🛝','생활'],['시금치','🥬','음식'],['계단','🪜','생활'],['계산기','🧮','학교'],['단추','🔘','생활'],['단어','🔤','학교']
  ,['거미','🕷️','동물'],['거북이','🐢','동물'],['석류','🍎','음식'],['범고래','🐋','동물'],
  ['둥지','🪺','자연'],['끼니','🍚','음식'],
  ['각도기','📐','학교'],['역사책','📖','학교'],['역도','🏋️','생활'],['술래','🏃','사람'],
  ['더위','☀️','자연'],['더덕','🌿','음식'],['봉투','✉️','생활'],['봉사','🤝','생활'],
  ['관람차','🎡','탈것'],['관악기','🎺','생활'],['로봇','🤖','생활'],['늘보','🦥','동물'],
  ['갑옷','🛡️','생활'],['붕어','🐟','동물'],['붕어빵','🐟','음식'],['주사위','🎲','생활'],
  ['주전자','🫖','생활'],['주머니','👝','생활'],['책가방','🎒','학교'],['책상','🪑','학교'],
  ['책장','📚','학교'],['스케이트','⛸️','생활'],['스피커','🔊','생활'],['찬물','💧','음식'],
  ['모자','🧢','생활'],['모기','🦟','동물'],['모래','🏖️','자연'],['슬리퍼','🩴','생활'],
  ['등대','🗼','장소'],['등나무','🌿','자연'],['등산화','🥾','생활'],['팔찌','📿','생활'],
  ['팔꿈치','💪','사람'],['밥상','🍚','생활'],['밥솥','🍚','생활'],['카메라','📷','생활'],
  ['카누','🛶','탈것'],['니트','🧶','생활'],['드라이기','💨','생활'],['위성','🛰️','자연'],
  ['위장','🫃','사람'],['게살','🦀','음식'],['채소','🥬','음식'],['채반','🧺','생활'],
  ['금붕어','🐠','동물'],['금반지','💍','생활'],['금고','🔐','생활'],['실내화','👟','생활'],
  ['실타래','🧶','생활'],['건전지','🔋','생활'],['건물','🏢','장소'],['영화관','🎬','장소'],
  ['영수증','🧾','생활'],['식탁','🍽️','생활'],['식물','🪴','자연'],['식빵','🍞','음식'],
  ['항아리','🏺','생활'],['항구','⚓','장소'],['깨소금','🧂','음식'],
  ['낭떠러지','⛰️','자연'],['상자','📦','생활'],['상어','🦈','동물'],['상추','🥬','음식'],
  ['대나무','🎋','자연'],['대야','🥣','생활'],['빵집','🥐','장소'],['빵가루','🍞','음식'],
  ['집게','🗜️','생활'],['집안','🏠','장소'],['안경','👓','생활'],['경찰차','🚓','탈것'],
  ['야구','⚾','생활'],['야자수','🌴','자연'],['타조알','🥚','음식'],['트럭','🚚','탈것'],
  ['알밤','🌰','음식'],['밤나무','🌳','자연'],['타자기','⌨️','생활'],['자물쇠','🔒','생활'],
  ['쇠고기','🥩','음식'],['키위','🥝','음식'],['키보드','⌨️','생활'],['커피','☕','음식'],
  ['퍼즐','🧩','생활'],['옷걸이','👚','생활'],['사진기','📷','생활'],['강아지','🐶','동물'],
  ['의자','🪑','생활'],['딸기','🍓','음식'],['버스','🚌','탈것'],['사진','🖼️','생활'],
  ['진주','🦪','자연'],['레코드','💿','생활'],['람부탄','🍒','음식'],['탄산수','🥤','음식']
].map(([word,emoji,category])=>({word,emoji,category}));

// Classroom bands are teaching groupings, not the dictionary's proficiency grades.
const vocabularyBands = [
  [1, '생활', '🏠', '가족 거울 그릇 모래성 개 강물 가방끈 인형 운동화 냉장고 냄비 노트 눈사람 놀이터 다람쥐 달걀말이 동생 동전 마당 목걸이 목도리 문 병 밥 빗자루 사자 새우 세탁기 손 손가락 숟가락 시장 신호 식당 오리 우물 냇물 우표 의사 자두 장난감 젓가락 지퍼 찻잔 칫솔 칠판 침대 코끼리 콩 컵 택시 토스트 파인애플 포도 피아노 하마 해달 호루라기 호박씨 휴지 꽃 집 달'],
  [2, '생활·학교', '📘', '각설탕 간판 감자전 강당 거실 건축 고속도로 골목 공원 공책 공터 공항 관찰 구명조끼 금요일 기상청 냉동실 다리미 대중교통 도장 독서 돌고래 등교 라면사리 물통 바느질 방학 버섯 벽돌 복도 보람 분수대 산책로 서점 수첩 숙제 스티커 쓰레기 안전모 안내문 얼음 우비 운동장 응급실 일기장 인도 정류장 전자레인지 전철 주머니칼 준비물 줄넘기 지도책 천둥 청소기 체육관 축구공 카페 커튼 통학차 퇴근 하교 현관 휴게소 횡단보도'],
  [3, '과학·수학', '🔬', '가속도 각도 감수분열 관성 광물 광합성 굴절 기압 기체 기후 난류 대기 대류 대사 도체 동위원소 마찰력 밀도 반도체 방사선 복사 분모 분수 분자 분해 산소 산화 삼각형 생태계 소수 수열 수증기 수평선 순환 신경 심장 압력 액체 에너지 염기 염색체 온도 원소 원자 원주율 유전자 이온 인력 인수분해 일차함수 전류 전압 전자 절연체 질량 질소 진동 진화 지각 지진 지층 채집 체세포 증발 증식 철광석 탄성 탄소 토양 파동 파장 편차 평행 함수 합성 해류 행성 현미경 호흡 화석 확률 회로 흡수'],
  [3, '사회·국어', '📖', '가설 가치 갈등 가격 격차 경제 경쟁 계급 계몽 고전 관점 교류 권리 권력 균형 규범 근거 논거 논증 대조 대중문화 독점 독립 동기 민주주의 문맥 문명 문학 문화 반론 발상 법률 변동 보편성 분업 비유 비판 사료 사상 사회 산업 서사 서술 서정 선거 선입견 설득 세계관 세대 소비 신뢰 언어 언론 역사 연대 영토 예산 은유 의무 의의 인구 인권 인용 입법 자본 자원 자치 전통 정의 제도 조세 주권 주제 증거 지리 직유 직업 참여 창작 청중 추론 타당성 토론 통계 통화 표현 풍자 합의 행정 혁신 헌법 확장 환경 화자 효율']
];
const existingWords = new Set(WORDS.map(entry => entry.word));
for (const word of ['프라이팬', '베개']) {
  if (existingWords.has(word)) continue;
  existingWords.add(word);
  WORDS.push({ word, category: '생활', emoji: '🔤', tier: 1 });
}
for (const [tier, category, emoji, entries] of vocabularyBands) {
  for (const word of entries.split(' ')) {
    if (existingWords.has(word)) continue;
    existingWords.add(word);
    WORDS.push({ word, category, emoji, tier });
  }
}
const concreteImages = {
  거울:'🪞', 인형:'🧸', 냉장고:'🧊', 냄비:'🍲', 노트:'📓', 눈사람:'⛄', 다람쥐:'🐿️', 동전:'🪙',
  목걸이:'📿', 문:'🚪', 병:'🫙', 밥:'🍚', 빗자루:'🧹', 사자:'🦁', 새우:'🦐', 세탁기:'🧺',
  시장:'🏪', 식당:'🍽️', 우표:'✉️', 의사:'🧑‍⚕️', 칫솔:'🪥', 침대:'🛏️', 코끼리:'🐘',
  콩:'🫘', 택시:'🚕', 포도:'🍇', 피아노:'🎹', 하마:'🦛', 휴지:'🧻', 꽃:'🌷', 달:'🌙', 강물:'🏞️',
  가족:'👪', 그릇:'🥣', 모래성:'🏖️', 가방끈:'🎒', 운동화:'👟', 놀이터:'🛝', 달걀말이:'🍳',
  동생:'🧒', 마당:'🏡', 목도리:'🧣', 손:'✋', 손가락:'☝️', 숟가락:'🥄', 신호:'🚦', 우물:'🪣',
  냇물:'🏞️', 젓가락:'🥢', 지퍼:'🤐', 찻잔:'🍵', 칠판:'🖍️', 토스트:'🍞', 파인애플:'🍍',
  해달:'🦦', 호루라기:'📣', 호박씨:'🎃', 돌고래:'🐬', 버섯:'🍄', 공책:'📓', 카페:'☕',
  줄넘기:'🪢', 축구공:'⚽', 우비:'🧥', 전철:'🚇', 천둥:'⛈️', 얼음:'🧊', 천체:'🔭'
};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const levels = {
  A: { choices: 3, tier: 1, defaultInput: 'choice' },
  B: { choices: 6, tier: 2, defaultInput: 'choice' },
  C: { choices: 6, tier: 3, defaultInput: 'type' }
};
const inputInstructions = {
  choice: '시작하는 카드를 골라요.',
  type: '시작하는 단어를 입력해요.',
  voice: '시작하는 단어를 말해요.'
};
const pokemon = [
  { id: 25, name: '피카츄', theme: 'meadow' },
  { id: 133, name: '이브이', theme: 'forest' },
  { id: 4, name: '파이리', theme: 'canyon' },
  { id: 7, name: '꼬부기', theme: 'lake' },
  { id: 1, name: '이상해씨' },
  { id: 39, name: '푸린' },
  { id: 54, name: '고라파덕' },
  { id: 143, name: '잠만보' }
];
function pokemonImage(mon) {
  const base = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';
  return `<img class="pokemon-art" src="${base}/${mon.id}.png" alt="" referrerpolicy="no-referrer">`;
}
function renderPartnerOptions() {
  $('#partnerChoices').innerHTML = pokemon.slice(0, 4).map((mon, index) =>
    `<label class="partner-option"><input type="radio" name="partner" value="${mon.id}" ${index === 0 ? 'checked' : ''}>${pokemonImage(mon)}<span>${mon.name}</span></label>`
  ).join('');
  $('#partnerChoices').addEventListener('change', () => renderPartnerScene('#setupPartnerScene', selectedPartner()));
  renderPartnerScene('#setupPartnerScene', selectedPartner());
}
function selectedPartner() {
  const choice = $('input[name="partner"]:checked');
  return pokemon.find(mon => mon.id === Number(choice?.value)) || pokemon[0];
}
function renderPartnerScene(selector, mon) {
  document.body.dataset.partnerTheme = mon.theme;
  const scene = $(selector);
  scene.innerHTML = `<strong class="scene-name">${mon.name}와 함께</strong>${pokemonImage(mon)}`;
}
let partner = pokemon[0];
let encounters = [];
let pendingCard = null;
const rewardDialog = $('#cardReward');
function renderPokemon() {
  $('#activePartner').innerHTML = `${pokemonImage(partner)}<span>${partner.name}</span>`;
  $('#pokemonCollection').innerHTML = encounters.map(mon =>
    `<figure class="collection-card">${pokemonImage(mon)}<figcaption>${mon.name}</figcaption></figure>`
  ).join('');
  $('#pokemonProgress').textContent = encounters.length === pokemon.length - 1
    ? '포켓몬 친구를 모두 만났어요!'
    : `만난 친구 ${encounters.length}마리 · 다음 만남까지 ${3 - score % 3}단어`;
}
function offerPokemonCard() {
  if (score % 3 !== 0) return false;
  const next = pokemon.find(mon => mon !== partner && !encounters.includes(mon));
  if (!next) return false;
  pendingCard = next;
  $('#rewardArt').innerHTML = pokemonImage(next);
  $('#cardRewardTitle').textContent = next.name;
  rewardDialog.showModal();
  return true;
}
function collectPokemonCard() {
  if (!pendingCard || rewardDialog.open) return;
  const card = pendingCard;
  pendingCard = null;
  encounters.push(card);
  renderPokemon();
  setFeedback(`${card.name} 카드가 보관됐어요. 이제 컴퓨터 차례예요.`, true);
  turnTimer = setTimeout(computerTurn, 650);
}
function discardPendingCard() {
  pendingCard = null;
  if (rewardDialog.open) rewardDialog.close();
}
const opponents = [
  null,
  { name: '입문', depth: 0, help: '짧고 익숙한 단어를 먼저 골라요.' },
  { name: '기초', depth: 1, help: '다음에 한 번 더 이을 수 있는지 확인해요.' },
  { name: '보통', depth: 2, help: '두 단어 앞까지 내다봐요.' },
  { name: '도전', depth: 4, help: '네 단어 앞까지 내다봐요.' },
  { name: '상급', depth: 6, help: '여섯 단어 앞까지 내다봐요.' },
  { name: '끝없이 잇기', depth: 10, help: '최대 열 단어 앞을 살펴봐요. 막히면 쓴 단어를 다시 쓰거나 새 제시어로 계속해요.' }
];
const first = word => word[0];
const last = word => word.at(-1);
const randomItem = items => items[Math.floor(Math.random() * items.length)];
function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const pictureBoards = [
  '사과 오리 바나나 나비 토끼 사자 기린 우산 신발 연필 시계 버스 꽃 숟가락 달 집',
  '강아지 고양이 물고기 고래 비행기 기차 자전거 의자 책상 컵 사진기 토마토 감자 딸기 수박 무지개'
];
const artwork = new Map(pictureBoards.flatMap((board, page) => board.split(' ').map((word, index) => {
  return [word, { file: `assets/picture-board-${page + 1}.png`, index, atlas: false }];
})));
const classroomAtlases = [
  '과자 자동차 타조 조끼 조개 조각 개미 개나리 개구리 기둥 기타 기름 지우개 지갑 지도 지붕',
  '연필 교실 학교 도서관 공책 필통 가위 분필 칫솔 치약 컵 수저 냄비 프라이팬 국자 청소기',
  '두루미 두더지 불가사리 물개 자라 표범 표고버섯 미역 자두 파프리카 유자 수건 베개 거울 키보드 계산기'
];
classroomAtlases.forEach((board, page) => {
  board.split(' ').forEach((word, index) => {
    artwork.set(word, { file: `assets/classroom-atlas-${page + 1}.png`, index, atlas: true });
  });
});
function visual(word) {
  if (word.image) return `<img class="custom-art" src="${word.image}" alt="" loading="lazy">`;
  const art = artwork.get(word.word);
  if (!art) return `<span class="emoji" aria-hidden="true">${concreteImages[word.word] || word.emoji}</span>`;
  const x = (art.index % 4) * 100 / 3;
  const y = Math.floor(art.index / 4) * 100 / 3;
  return `<span class="art${art.atlas ? ' atlas-art' : ''}" aria-hidden="true" style="background-image:url('${art.file}');background-position:${x}% ${y}%"></span>`;
}

let level = 'A';
let ai = 3;
let hintStep = 0;
let hintWord;
let current;
let chain = [];
let reportLog = [];
let reportStarted;
let learningId;
let learnerName = '';
const learningHistory = createLearningHistory($('#results'));
let wrongAttempts = 0;
let hintsOpened = 0;
let used = new Set();
let score = 0;
let computerScore = 0;
let phase = 'setup';
let turnTimer;
let speechTimer = null;
let utterance;
let composing = false;
let inputMode = 'choice';
let recognition = null;
let wordCheck = null;
let dictionaryOptions = [];
let answerTime = 60;
let answerRemaining = 0;
let answerDeadline = null;
let answerTick;
let timedOut = 0;
let musicEnabled = true;
const backgroundMusic = $('#backgroundMusic');
backgroundMusic.volume = .55;
let collectedBalls = 0;
const adventure = createAdventure($('#adventureMap'), () => {
  collectedBalls++;
  studentTurn('몬스터볼을 찾았어요! 이제 끝말을 이어요.');
}, message => {
  const status = $('#adventurePosition');
  if (status.textContent !== message) status.textContent = message;
});
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const answer = $('#answerInput');
const form = $('#answerForm');
const clearKeyboardShift = bindHangulKeyboard({
  keyboard: $('#hangulKeyboard'),
  field: answer,
  canType: () => phase === 'student' && inputMode === 'type' && !composing
});
const wordsByName = new Map();
const byFirst = new Map();
function indexWord(word) {
  wordsByName.set(word.word, word);
  const letter = first(word.word);
  if (!byFirst.has(letter)) byFirst.set(letter, []);
  byFirst.get(letter).push(word);
}
WORDS.forEach(indexWord);
const classroomWords = [];
function addClassroomWord(entry) {
  if (wordsByName.has(entry.word)) return;
  classroomWords.push(entry);
  const word = { ...entry, category: '추가 단어', emoji: '🔤' };
  WORDS.push(word);
  indexWord(word);
}
readClassroomWords().forEach(addClassroomWord);
function continuations(word, excluded = used) {
  return (byFirst.get(last(word.word)) || []).filter(next =>
    (next.tier || 1) <= levels[level].tier && !excluded.has(next.word)
  );
}

function stopSpeech() {
  clearTimeout(speechTimer);
  speechTimer = null;
  window.speechSynthesis?.cancel();
  utterance = null;
  syncMusic();
}
function speak(message) {
  if (!message || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  stopListening();
  stopSpeech();
  speechTimer = setTimeout(() => {
    speechTimer = null;
    utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = 'ko-KR';
    utterance.rate = 0.9;
    const korean = speechSynthesis.getVoices().find(voice => /^ko(?:-|_)/i.test(voice.lang));
    if (korean) utterance.voice = korean;
    const reading = utterance;
    reading.onend = reading.onerror = () => {
      if (utterance !== reading) return;
      utterance = null;
      syncMusic();
    };
    speechSynthesis.speak(utterance);
  }, 100);
  syncMusic();
}
function setMusic(enabled) {
  musicEnabled = enabled;
  $('#musicBtn').setAttribute('aria-pressed', String(enabled));
  $('#musicState').textContent = enabled ? '켜짐' : '꺼짐';
}
function syncMusic() {
  const shouldPlay = musicEnabled && !document.hidden && !speechTimer && !utterance && !recognition &&
    $('#play').classList.contains('active') && !$('#gamePanel').classList.contains('hidden');
  if (!shouldPlay) {
    backgroundMusic.pause();
    return;
  }
  if (backgroundMusic.paused) backgroundMusic.play().catch(error => {
    if (error.name !== 'AbortError') setMusic(false);
  });
}
function stopAnswerClock() {
  clearTimeout(answerTick);
  answerDeadline = null;
}
function pauseAnswerClock() {
  if (answerDeadline !== null) answerRemaining = Math.max(0, answerDeadline - performance.now());
  stopAnswerClock();
}
function syncAnswerClock() {
  if (level !== 'C' || phase !== 'student') return;
  if (wordCheck || document.hidden || !$('#play').classList.contains('active')) {
    pauseAnswerClock();
  } else if (answerDeadline === null) {
    answerDeadline = performance.now() + answerRemaining;
    updateAnswerClock();
  }
}
function updateAnswerClock() {
  if (answerDeadline === null) return;
  const remaining = Math.max(0, answerDeadline - performance.now());
  const seconds = Math.ceil(remaining / 1000);
  $('#clockSeconds').textContent = `${seconds}초`;
  $('#clockProgress').value = seconds;
  $('#answerClock').toggleAttribute('data-urgent', seconds <= 10);
  if (!remaining) return expireAnswer();
  answerTick = setTimeout(updateAnswerClock, Math.max(1, remaining - (seconds - 1) * 1000));
}
function expireAnswer() {
  if (phase !== 'student' || level !== 'C') return;
  stopAnswerClock();
  stopListening();
  stopSpeech();
  resetHint();
  phase = 'computer';
  timedOut++;
  $('#choices').replaceChildren();
  form.classList.add('hidden');
  $('#voiceControls').classList.add('hidden');
  render();
  const notice = '시간이 다 돼 이번 차례를 컴퓨터에게 넘겼어요.';
  setFeedback(notice);
  turnTimer = setTimeout(() => computerTurn(`${notice} `), 900);
}
function switchView(id) {
  stopListening();
  stopSpeech();
  $$('.view').forEach(view => view.classList.toggle('active', view.id === id));
  $$('.nav-btn').forEach(button => button.classList.toggle('active', button.dataset.view === id));
  const deepLink = id === 'guide' || id === 'results' || id === 'typing';
  if (deepLink && location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`);
  if (!deepLink && /^(#guide|#results|#typing)$/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
  if (id === 'results') learningHistory.refresh();
  if (id === 'typing') typingPractice.open();
  else typingPractice.pause();
  if (phase === 'explore') {
    if (id === 'play') adventure.start(collectedBalls);
    else adventure.stop();
  }
  syncAnswerClock();
  syncMusic();
  scrollTo({ top: 0, behavior: 'instant' });
}
function showLevels() {
  clearTimeout(turnTimer);
  stopAnswerClock();
  wordCheck = null;
  adventure.stop();
  discardPendingCard();
  phase = 'setup';
  $('#introPanel').classList.remove('hidden');
  $('#gamePanel').classList.add('hidden');
  switchView('play');
  $('input[name="level"]:checked').focus();
}
function setLevel() {
  level = $('input[name="level"]:checked').value;
  $('#example').classList.toggle('hidden', level !== 'A');
  $('#answerTimeSetup').classList.toggle('hidden', level !== 'C');
  $('#introPanel').dataset.level = level;
}

function showAiHelp() {
  const difficulty = selectedDifficulty();
  $('#aiHelp').textContent = `${difficulty}단계 · ${opponents[difficulty].help}`;
}
function selectedDifficulty() {
  const value = Number($('input[name="aiDifficulty"]:checked')?.value);
  return opponents[value] ? value : 3;
}
function startWord(fresh = false) {
  if (level === 'C' && ai >= 4) {
    const advancedStarts = WORDS.filter(word => word.tier === 3 && canContinue(word));
    if (advancedStarts.length) return randomItem(advancedStarts);
  }
  const starters = ['사과', '나비', '바다', '학교', '물고기']
    .map(word => wordsByName.get(word))
    .filter(canContinue);
  return level === 'A' && !fresh ? starters[0] : randomItem(starters);
}
function addWord(word, role = 'start') {
  current = word;
  chain.push(word);
  used.add(word.word);
  reportLog.push({
    text: word.word,
    role,
    method: role === 'student' ? inputMode : '',
    image: word.image || '',
    atlas: artwork.get(word.word) || null,
    icon: concreteImages[word.word] || word.emoji
  });
}
function setFeedback(message, good = false) {
  $('#feedback').textContent = message;
  $('#feedback').classList.toggle('good', good);
}
function saveLearningRecord() {
  if (!learnerName || !(score || wrongAttempts || hintsOpened || timedOut)) return;
  const words = reportLog.filter(entry => entry.role === 'student').map(({ text, method }) => ({ text, method }));
  const saved = learningHistory.save(learningId, {
    learner: learnerName, started: reportStarted.getTime(), partner: partner.name,
    level, ai, words, computerScore, wrongAttempts, hintsOpened, timedOut
  });
  const message = saved ? `${learnerName} · 학습 기록이 이 브라우저에 저장됐어요.` : '학습 기록을 저장할 수 없어요. 이번 판은 평가 결과지 PDF로 보관할 수 있어요.';
  const status = $('#learningSave');
  if (status.textContent !== message) status.textContent = message;
}
function retryWord() {
  wrongAttempts++;
  saveLearningRecord();
}
function render() {
  const exploring = phase === 'explore';
  $('#adventure').classList.toggle('hidden', !exploring);
  $('#wordChallenge').classList.toggle('hidden', exploring);
  $('#score').textContent = score;
  $('#computerScore').textContent = computerScore;
  $('#lastWord').textContent = current.word;
  $('#lastWordEmoji').innerHTML = level === 'C' ? '' : visual(current);
  $('#targetSyllable').textContent = last(current.word);
  $('#answerInstruction').textContent = inputInstructions[inputMode];
  $('#inputModes').classList.toggle('hidden', phase !== 'student');
  $('#answerClock').classList.toggle('hidden', level !== 'C' || phase !== 'student');
  $('#turnPrompt').classList.toggle('hidden', phase !== 'student');
  $('#computerReply').classList.toggle('hidden', phase !== 'reply');
  $('#recovery').classList.toggle('hidden', phase !== 'recovery');
  $('#hintBtn').disabled = phase !== 'student';
  $('#chain').innerHTML = chain.slice(-24).map(word => word
    ? `<span class="chain-chip">${level === 'C' ? '' : (concreteImages[word.word] || word.emoji) + ' '}${word.word}</span>`
    : '<span class="chain-chip break">새 제시어</span>'
  ).join('');
  $('#chain').scrollLeft = $('#chain').scrollWidth;
  saveLearningRecord();
}
function startGame() {
  clearTimeout(turnTimer);
  stopAnswerClock();
  wordCheck = null;
  dictionaryOptions = [];
  adventure.stop();
  discardPendingCard();
  stopSpeech();
  stopListening();
  setLevel();
  answerTime = Number($('input[name="answerTime"]:checked').value);
  inputMode = levels[level].defaultInput;
  partner = selectedPartner();
  encounters = [];
  ai = selectedDifficulty();
  chain = [];
  reportLog = [];
  reportStarted = new Date();
  learnerName = $('#learnerName').value.trim().replace(/\s+/g, ' ').normalize('NFC');
  learningId = crypto.randomUUID?.() ?? `${reportStarted.getTime()}-${Math.random().toString(36).slice(2)}`;
  learningHistory.chooseLearner(learnerName);
  $('#learningSave').classList.toggle('hidden', !learnerName);
  $('#learningSave').textContent = learnerName ? `${learnerName} · 답하거나 힌트를 보면 학습 기록이 저장돼요.` : '';
  wrongAttempts = 0;
  hintsOpened = 0;
  timedOut = 0;
  clearReportLinks();
  $('#reportStatus').textContent = '';
  used = new Set();
  score = computerScore = 0;
  composing = false;
  $('#introPanel').classList.add('hidden');
  $('#gamePanel').classList.remove('hidden');
  syncMusic();
  $('#gamePanel').dataset.level = level;
  $('#gameLevels').textContent = `학생 ${level} · 컴퓨터 ${ai}단계 ${opponents[ai].name}${level === 'C' ? ` · 답변 ${answerTime}초` : ''}`;
  $('#continueBtn').textContent = level === 'C' ? '다음 몬스터볼 찾기' : '내 차례';
  $('#matchPartner').innerHTML = pokemonImage(partner);
  addWord(startWord());
  renderPartnerScene('#gamePartnerScene', partner);
  renderPokemon();
  if (level === 'C') {
    collectedBalls = 0;
    adventure.reset(partner.id);
    return explore();
  }
  studentTurn('내 차례예요.');
}
function explore() {
  phase = 'explore';
  resetHint();
  $('#choices').replaceChildren();
  form.classList.add('hidden');
  $('#voiceControls').classList.add('hidden');
  setFeedback('');
  $('#adventureCount').textContent = `획득 ${collectedBalls}개`;
  render();
  adventure.start(collectedBalls);
  if ($('#play').classList.contains('active')) $('#adventureTitle').focus();
}
async function studentTurn(message) {
  const recycled = recycleIfNeeded();
  if (recycled) message += ' 안 쓴 답이 없어 앞에 나온 단어를 다시 쓸 수 있어요.';
  dictionaryOptions = [];
  if (!continuations(current).length) {
    const game = reportStarted;
    const letter = last(current.word);
    phase = 'checking';
    render();
    setFeedback(`‘${letter}’로 시작하는 단어를 사전에서 확인하고 있어요.`);
    const options = await dictionaryContinuations(letter, used).catch(() => []);
    if (reportStarted !== game || phase !== 'checking') return;
    if (!options.length) {
      if (ai === 6) return offerRecovery();
      return finishMatch(`‘${letter}’로 이을 단어를 찾지 못했어요.`, '컴퓨터가 이겼어요!');
    }
    dictionaryOptions = options;
    if (inputMode === 'choice') inputMode = 'type';
  }
  phase = 'student';
  resetHint();
  render();
  setFeedback(message);
  answer.disabled = $('#submitAnswer').disabled = false;
  answer.value = '';
  composing = false;
  clearKeyboardShift();
  $('#voiceStatus').textContent = '';
  renderStudentInput();
  if (level === 'C') {
    answerRemaining = answerTime * 1000;
    $('#clockSeconds').textContent = `${answerTime}초`;
    $('#clockProgress').max = $('#clockProgress').value = answerTime;
    $('#answerClock').removeAttribute('data-urgent');
    syncAnswerClock();
  }
  if ($('#play').classList.contains('active')) {
    if (inputMode === 'choice') $('#choices').firstElementChild?.focus({ preventScroll: true });
    if (inputMode === 'type') answer.focus();
    if (inputMode === 'voice') $('#listenBtn').focus();
  }
}
function renderStudentInput() {
  const choices = $('#choices');
  choices.replaceChildren();
  $('#answerInstruction').textContent = inputInstructions[inputMode];
  $$('.input-modes button').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.input === inputMode))
  );
  form.classList.toggle('hidden', inputMode === 'choice');
  $('#hangulPad').classList.toggle('hidden', inputMode !== 'type');
  answer.setAttribute('inputmode', inputMode === 'type' ? 'none' : 'text');
  $('#voiceControls').classList.toggle('hidden', inputMode !== 'voice');
  if (inputMode !== 'choice') return;
  for (const word of choiceWords()) {
    const button = document.createElement('button');
    button.className = 'choice';
    button.dataset.word = word.word;
    button.innerHTML = `${level === 'C' ? '' : visual(word)}<span class="word">${word.word}</span>`;
    button.addEventListener('click', () => submitWord(word.word, button));
    choices.append(button);
  }
}
function choiceWords() {
  const { choices, tier } = levels[level];
  const options = rankedContinuations(current, 4);
  if (!options.length) {
    const candidates = dictionaryOptions.slice(0, 2);
    if (!candidates.length) return [];
    const distractors = shuffled(WORDS.filter(word => (word.tier || 1) <= tier && first(word.word) !== last(current.word)));
    return shuffled([...candidates, ...distractors.slice(0, choices - candidates.length)]);
  }
  const viable = options.filter(option => option.depth >= Math.min(2, options[0].depth));
  const correct = viable.slice(0, level === 'A' ? 1 : 2).map(option => option.word);
  const target = last(current.word);
  const distractors = shuffled(WORDS.filter(word =>
    (word.tier || 1) <= tier && first(word.word) !== target && word.word !== current.word
  )).slice(0, choices - correct.length);
  return shuffled([...correct, ...distractors]);
}
function changeInput(mode) {
  if (phase !== 'student' || wordCheck || mode === inputMode) return;
  stopListening();
  inputMode = mode;
  clearKeyboardShift();
  resetHint();
  $('#voiceStatus').textContent = mode === 'voice'
    ? (Recognition ? '듣기 시작을 누르고 단어 하나를 말해요.' : '이 브라우저에서는 음성 인식을 쓸 수 없어요. 타자나 카드 선택을 이용해 주세요.')
    : '';
  renderStudentInput();
}
function setListening(listening) {
  const button = $('#listenBtn');
  button.setAttribute('aria-pressed', String(listening));
  button.textContent = listening ? '⏹ 듣기 취소' : '🎙️ 듣기 시작';
  syncMusic();
}
function stopListening() {
  if (!recognition) return;
  const session = recognition;
  recognition = null;
  session.abort();
  setListening(false);
  $('#voiceStatus').textContent = '듣기를 멈췄어요.';
}
function toggleListening() {
  if (!Recognition || inputMode !== 'voice' || phase !== 'student' || wordCheck) return;
  if (recognition) return stopListening();
  stopSpeech();
  const status = $('#voiceStatus');
  const session = new Recognition();
  recognition = session;
  session.lang = 'ko-KR';
  session.continuous = false;
  session.interimResults = false;
  session.onresult = event => {
    if (recognition !== session) return;
    const spoken = (event.results[event.resultIndex]?.[0]?.transcript || '')
      .normalize('NFC').trim().replace(/[.!?。！？]+$/u, '').replace(/\s+/gu, '');
    if (!spoken) return;
    answer.value = spoken;
    $('#addAnswerWord').classList.add('hidden');
    status.textContent = `‘${spoken}’(으)로 들었어요. 확인하거나 고친 뒤 ‘단어 잇기’를 누르세요.`;
  };
  session.onerror = event => {
    if (recognition !== session) return;
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      status.textContent = '마이크를 쓸 수 없어요. 브라우저에서 마이크를 허용하거나 타자·카드 선택을 이용해 주세요.';
    } else {
      status.textContent = '말을 알아듣지 못했어요. 다시 말하거나 답 칸에 직접 써 주세요.';
    }
  };
  session.onend = () => {
    if (recognition !== session) return;
    recognition = null;
    setListening(false);
    if (status.textContent === '듣고 있어요. 단어 하나를 말해 주세요.') {
      status.textContent = '들은 단어가 없어요. 다시 말하거나 답 칸에 직접 써 주세요.';
    }
  };
  try {
    status.textContent = '듣고 있어요. 단어 하나를 말해 주세요.';
    session.start();
    setListening(true);
  } catch {
    recognition = null;
    setListening(false);
    status.textContent = '음성 인식을 시작하지 못했어요. 타자나 카드 선택을 이용해 주세요.';
  }
}
function recycleIfNeeded() {
  if (ai !== 6 || continuations(current).length) return false;
  const reset = new Set([current.word]);
  if (!continuations(current, reset).length) return false;
  used = reset;
  return true;
}
function offerRecovery() {
  phase = 'recovery';
  stopListening();
  resetHint();
  render();
  $('#choices').replaceChildren();
  form.classList.add('hidden');
  $('#recoveryMessage').textContent = `‘${last(current.word)}’로 이을 단어가 없어요. 점수를 그대로 두고 새 제시어로 계속할 수 있어요.`;
  setFeedback('');
  if ($('#play').classList.contains('active')) $('#recoveryBtn').focus();
}
function continuePractice() {
  if (phase !== 'recovery') return;
  stopSpeech();
  used = new Set();
  chain.push(null);
  addWord(startWord(true));
  if (level === 'C') return explore();
  studentTurn('새 제시어에서 이어 가요. 내 차례예요.');
}
function canContinue(word) {
  return continuations(word).some(next => next !== word);
}

function downstreamLength(word, excluded, limit, budget) {
  if (!limit || budget.remaining-- <= 0) return 0;
  excluded.add(word.word);
  let longest = 0;
  for (const next of continuations(word, excluded)) {
    longest = Math.max(longest, 1 + downstreamLength(next, excluded, limit - 1, budget));
    if (longest === limit || budget.remaining <= 0) break;
  }
  excluded.delete(word.word);
  return longest;
}

function rankedContinuations(word, depth = opponents[ai].depth, preferAdvanced = false) {
  return shuffled(continuations(word)).map(next => ({
    word: next,
    depth: downstreamLength(next, new Set(used), depth, { remaining: 2200 }),
    exits: continuations(next).filter(option => option !== next).length
  })).sort((a, b) => {
    if (depth === 0) return (a.word.tier || 1) - (b.word.tier || 1) || a.word.word.length - b.word.word.length;
    return b.depth - a.depth ||
      (preferAdvanced ? (b.word.tier || 1) - (a.word.tier || 1) : 0) ||
      (depth >= 4 ? b.exits - a.exits : 0);
  });
}

async function submitWord(value, button) {
  if (phase !== 'student' || wordCheck) return;
  if (level === 'C' && answerDeadline !== null && performance.now() >= answerDeadline) return expireAnswer();
  $('#addAnswerWord').classList.add('hidden');
  let word = wordsByName.get(value);
  if (!value) return setFeedback('이을 단어를 입력해요.');
  if (first(value) !== last(current.word)) {
    retryWord();
    button?.classList.add('wrong');
    return setFeedback(`‘${last(current.word)}’로 시작하는 단어를 찾아요. 다시 해 보세요.`);
  }
  if (used.has(value)) {
    retryWord();
    return setFeedback('이번 시합에서 이미 쓴 단어예요. 다른 단어를 찾아요.');
  }
  if (!word) {
    const add = $('#addAnswerWord');
    if (!dictionaryWordPattern.test(value)) {
      retryWord();
      return setFeedback('한글 단어 하나를 띄어쓰기 없이 입력해요.');
    }
    const check = {};
    wordCheck = check;
    pauseAnswerClock();
    stopListening();
    answer.disabled = $('#submitAnswer').disabled = true;
    setFeedback(`‘${value}’를 사전에서 확인하고 있어요.`);
    const found = await dictionaryHas(value).catch(() => null);
    if (wordCheck !== check || phase !== 'student') return;
    wordCheck = null;
    answer.disabled = $('#submitAnswer').disabled = false;
    if (found === true) {
      word = dictionaryEntry(value);
    } else {
      add.dataset.word = value;
      add.classList.remove('hidden');
      setFeedback(found === null ? '사전을 불러오지 못했어요. 실제 단어인지 선생님이 확인한 뒤 이을 수 있어요.'
        : '이 표기를 사전 목록에서 찾지 못했어요. 실제 단어인지 선생님이 확인한 뒤 이을 수 있어요.');
      syncAnswerClock();
      return;
    }
  }
  acceptStudentWord(word);
}
function acceptStudentWord(word) {
  stopAnswerClock();
  stopSpeech();
  stopListening();
  resetHint();
  phase = 'computer';
  addWord(word, 'student');
  score++;
  renderPokemon();
  render();
  $('#choices').replaceChildren();
  form.classList.add('hidden');
  $('#voiceControls').classList.add('hidden');
  setFeedback(`맞았어요! 컴퓨터는 ‘${last(word.word)}’로 시작하는 단어를 찾아요.`, true);
  if (!offerPokemonCard()) turnTimer = setTimeout(computerTurn, 650);
}
async function computerTurn(prefix = '') {
  const recycled = recycleIfNeeded();
  let reply = rankedContinuations(current, opponents[ai].depth, level === 'C' && ai >= 5)[0]?.word;
  if (!reply) {
    const game = reportStarted;
    const options = await dictionaryContinuations(last(current.word), used).catch(() => []);
    if (reportStarted !== game || phase !== 'computer') return;
    reply = options.find(word => canContinue(word)) || options[0];
  }
  if (!reply) {
    if (ai === 6) return offerRecovery();
    finishMatch(`컴퓨터가 ‘${last(current.word)}’로 이을 단어를 찾지 못했어요.`, '내가 이겼어요!');
    return;
  }
  const previous = current.word;
  const shared = last(previous);
  addWord(reply, 'computer');
  computerScore++;
  phase = 'reply';
  render();
  $('#computerConnection').innerHTML = `${previous.slice(0, -1)}<mark>${shared}</mark> → <mark>${shared}</mark>${reply.word.slice(1)}`;
  const notice = recycled ? ' 안 쓴 답이 없어 앞에 나온 단어를 다시 썼어요.' : '';
  setFeedback(`${prefix}컴퓨터가 ‘${shared}’로 시작하는 ‘${reply.word}’로 이었어요.${notice}`, true);
  if ($('#play').classList.contains('active')) $('#continueBtn').focus();
}
function continueAfterReply() {
  if (phase !== 'reply') return;
  stopSpeech();
  if (level === 'C') return explore();
  studentTurn(`내 차례예요. ‘${current.word}’의 마지막 글자는 ‘${last(current.word)}’예요.`);
}
function finishMatch(previous, result = '컴퓨터와 비겼어요!') {
  phase = 'finished';
  stopListening();
  resetHint();
  render();
  $('#choices').replaceChildren();
  form.classList.add('hidden');
  setFeedback(`${previous} ${result} ${score} 대 ${computerScore}. 다시 하려면 새 게임을 눌러요.`.trim(), true);
  if ($('#play').classList.contains('active')) $('#newBtn').focus();
}
$$('.nav-btn').forEach(button => button.addEventListener('click', () => switchView(button.dataset.view)));
$('.brand').addEventListener('click', event => {
  event.preventDefault();
  showLevels();
});
$$('input[name="level"]').forEach(input => input.addEventListener('change', setLevel));
renderPartnerOptions();
$$('.input-modes button').forEach(button => button.addEventListener('click', () => changeInput(button.dataset.input)));
$$('.adventure-controls button').forEach(button => button.addEventListener('click', () => adventure.nudge(button.dataset.move)));
setLevel();
showAiHelp();
$$('input[name="aiDifficulty"]').forEach(input => input.addEventListener('change', showAiHelp));
$('#startBtn').addEventListener('click', startGame);
$('#newBtn').addEventListener('click', startGame);
$('#keepCard').addEventListener('click', () => rewardDialog.close());
rewardDialog.addEventListener('close', collectPokemonCard);
$('#levelsBtn').addEventListener('click', showLevels);
$('#musicBtn').addEventListener('click', () => {
  setMusic(!musicEnabled);
  syncMusic();
});
document.addEventListener('visibilitychange', () => {
  syncAnswerClock();
  syncMusic();
});
$('#continueBtn').addEventListener('click', continueAfterReply);
$('#recoveryBtn').addEventListener('click', continuePractice);
$('#listenBtn').disabled = !Recognition;
$('#listenBtn').addEventListener('click', toggleListening);
answer.addEventListener('compositionstart', () => { composing = true; });
answer.addEventListener('compositionend', () => { composing = false; });
answer.addEventListener('input', () => $('#addAnswerWord').classList.add('hidden'));
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!composing && inputMode !== 'choice') submitWord(answer.value.trim().normalize('NFC'));
});
$('#speakBtn').addEventListener('click', () => {
  if (phase === 'explore') return speak($('#adventurePosition').textContent);
  const message = phase === 'student'
    ? `${current.word}. 마지막 글자, ${last(current.word)}.`
    : $('#feedback').textContent;
  speak(message);
});
function resetHint() {
  hintStep = 0;
  hintWord = null;
  $('#hintPanel').classList.add('hidden');
  $('#hintBtn').textContent = '💡 힌트';
  $('#addAnswerWord').classList.add('hidden');
}
function showHint() {
  if (phase !== 'student' || wordCheck) return;
  const panel = $('#hintPanel');
  const options = $$('.choice');
  const correctOption = options.find(option => first(option.dataset.word) === last(current.word));
  hintWord ||= (correctOption && wordsByName.get(correctOption.dataset.word)) || rankedContinuations(current, 4)[0]?.word || dictionaryOptions[0];
  if (!hintWord) return;
  panel.classList.remove('hidden');
  if (hintStep < 3) {
    hintsOpened++;
    saveLearningRecord();
  }
  hintStep = Math.min(3, hintStep + 1);
  const letter = first(hintWord.word);
  if (hintStep === 1) {
    panel.textContent = `첫 글자 힌트 · ‘${letter}’로 시작해요.`;
    $('#hintBtn').textContent = '💡 힌트 더 보기';
  } else if (hintStep === 2) {
    const clue = `‘${letter}’로 시작하는 ${hintWord.word.length}글자 · ${hintWord.category}`;
    if (level === 'C') panel.textContent = clue;
    else panel.innerHTML = `${visual(hintWord)} ${clue}`;
    $('#hintBtn').textContent = '💡 답 보기';
  } else {
    panel.textContent = `이을 수 있는 단어 · ${hintWord.word}`;
    options.find(option => option.dataset.word === hintWord.word)?.classList.add('hint');
    $('#hintBtn').textContent = '🔊 힌트 읽기';
    speak(hintWord.word);
  }
}
$('#hintBtn').addEventListener('click', showHint);
const reportFiles = new Map();
async function exportThisGame(kind, button) {
  if (!reportLog.length) return;
  const status = $('#reportStatus');
  const panel = kind === 'worksheet' ? $('#worksheetFile') : $('#evaluationFile');
  const snapshot = {
    started: reportStarted,
    entries: reportLog.slice(),
    level, ai, partner: partner.name,
    studentScore: score, computerScore, wrongAttempts, hintsOpened, timedOut,
    finished: phase === 'finished'
  };
  button.disabled = true;
  status.textContent = 'PDF를 만들고 있어요.';
  try {
    const blob = await createSessionPdf(snapshot, kind);
    const name = sessionPdfName(snapshot, kind);
    const staged = await stagePdfDownload(blob, name);
    if (reportStarted !== snapshot.started) return;
    releaseReportFile(panel);
    const url = staged ? null : URL.createObjectURL(blob);
    const file = typeof File === 'function' ? new File([blob], name, { type: 'application/pdf' }) : null;
    const canShare = file && navigator.share && navigator.canShare?.({ files: [file] });
    reportFiles.set(panel, { url, file });
    panel.querySelector('[data-open]').href = staged?.open || url;
    const download = panel.querySelector('[data-download]');
    download.href = staged?.download || url;
    if (staged) download.removeAttribute('download');
    else download.download = name;
    panel.querySelector('[data-share]').classList.toggle('hidden', !canShare);
    panel.classList.remove('hidden');
    status.textContent = canShare
      ? '휴대폰에 보관하려면 파일로 저장·공유를 눌러 저장 위치를 골라 주세요.'
      : 'PDF가 준비됐어요. 다운로드하거나 PDF 열기를 눌러 주세요.';
    const location = button.getBoundingClientRect();
    if (location.height && location.bottom > 0 && location.top < window.innerHeight) {
      panel.scrollIntoView({ block: 'nearest' });
    }
  } catch (error) {
    console.error(error);
    if (reportStarted === snapshot.started) status.textContent = 'PDF를 만들지 못했어요. 다시 눌러 주세요.';
  } finally {
    button.disabled = false;
  }
}
function releaseReportFile(panel) {
  const report = reportFiles.get(panel);
  if (!report) return;
  if (report.url) URL.revokeObjectURL(report.url);
  reportFiles.delete(panel);
  panel.querySelectorAll('a').forEach(link => link.removeAttribute('href'));
  panel.classList.add('hidden');
}
function clearReportLinks() {
  for (const panel of reportFiles.keys()) releaseReportFile(panel);
}
$$('.report-file [data-share]').forEach(button => button.addEventListener('click', async () => {
  const panel = button.closest('.report-file');
  const report = reportFiles.get(panel);
  if (!report?.file) return;
  try {
    await navigator.share({ files: [report.file] });
  } catch (error) {
    if (error.name === 'AbortError' || reportFiles.get(panel) !== report) return;
    $('#reportStatus').textContent = '공유 메뉴를 열 수 없어요. PDF 열기를 눌러 미리보기에서 저장해 주세요.';
  }
}));
$('#worksheetPdf').addEventListener('click', event => exportThisGame('worksheet', event.currentTarget));
$('#evaluationPdf').addEventListener('click', event => exportThisGame('evaluation', event.currentTarget));
$('#fullscreenBtn').addEventListener('click', () => {
  const action = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  action?.catch(() => {});
});
document.addEventListener('keydown', event => {
  if (phase === 'explore' && $('#play').classList.contains('active') &&
      !event.altKey && !event.ctrlKey && !event.metaKey && Object.hasOwn(adventureDirections, event.key)) {
    event.preventDefault();
    adventure.keyDown(event.key);
    return;
  }
  if (phase !== 'student' || inputMode !== 'choice' || !$('#play').classList.contains('active') ||
      event.altKey || event.ctrlKey || event.metaKey || !/^[1-6]$/.test(event.key)) return;
  $$('.choice')[Number(event.key) - 1]?.click();
});
document.addEventListener('keyup', event => adventure.keyUp(event.key));

let activeCat = '전체';
function renderFilters(){ const cats=['전체',...new Set(WORDS.map(w=>w.category))]; $('#filters').innerHTML=cats.map(c=>`<button class="filter ${c===activeCat?'active':''}" data-cat="${c}">${c}</button>`).join(''); $$('.filter').forEach(b=>b.addEventListener('click',()=>{activeCat=b.dataset.cat;renderFilters();renderWords();})); }
function renderWords() {
  const query = $('#searchInput').value.trim();
  const band = $('#wordBand').value;
  const labels = ['','생활 기초','생활·학교 확장','교과 심화'];
  const list = WORDS.filter(word =>
    (activeCat === '전체' || word.category === activeCat) &&
    (band === 'all' || (word.tier || 1) === Number(band)) &&
    word.word.includes(query)
  );
  $('#wordCount').textContent = WORDS.length;
  $('#wordGrid').innerHTML = list.length ? list.map(word => `<article class="word-card">
    ${visual(word)}<b>${word.word}</b><small>${labels[word.tier || 1]} · ${word.category}</small>
    <button data-speak="${word.word}" aria-label="${word.word} 읽어 주기">🔊 듣기</button>
  </article>`).join('') : '<p>조건에 맞는 단어가 없어요.</p>';
  $$('[data-speak]').forEach(button => button.addEventListener('click', () => speak(button.dataset.speak)));
}
$('#searchInput').addEventListener('input', renderWords);
$('#wordBand').addEventListener('change', renderWords);
const customForm = $('#customWordForm');
const customName = $('#customWord');
$('#addAnswerWord').addEventListener('click', event => {
  const button = event.currentTarget;
  const value = button.dataset.word;
  if (button.classList.contains('hidden') || phase !== 'student' || wordCheck ||
      !dictionaryWordPattern.test(value) || first(value) !== last(current.word) || used.has(value)) return;
  if (level === 'C' && answerDeadline !== null && performance.now() >= answerDeadline) return expireAnswer();
  acceptStudentWord(dictionaryEntry(value));
});
$('#backToGame').addEventListener('click', () => {
  switchView('play');
  if (phase === 'student' && inputMode !== 'choice') answer.focus();
});
customForm.addEventListener('submit', async event => {
  event.preventDefault();
  const word = customName.value.trim().normalize('NFC');
  const tier = Number($('#customTier').value);
  const status = $('#customWordStatus');
  if (!customWordPattern.test(word)) {
    status.textContent = '한글 단어를 띄어쓰기 없이 입력해 주세요.';
    return;
  }
  if (wordsByName.has(word)) {
    status.textContent = `‘${word}’ 카드는 이미 있어요.`;
    return;
  }
  const button = customForm.querySelector('button[type="submit"]');
  if (button.disabled) return;
  button.disabled = true;
  try {
    const image = await classroomImage($('#customImage').files[0]);
    const entry = { word, tier, image };
    if (!isClassroomWord(entry)) throw new Error('단어와 사용 단계를 다시 확인해 주세요.');
    saveClassroomWords([...classroomWords, entry]);
    addClassroomWord(entry);
    activeCat = '추가 단어';
    $('#searchInput').value = '';
    $('#wordBand').value = 'all';
    renderFilters();
    renderWords();
    if (phase === 'student' && inputMode === 'choice') {
      resetHint();
      renderStudentInput();
    }
    status.textContent = `‘${word}’ 카드를 저장했어요. 게임에 바로 쓸 수 있어요.`;
    customName.value = '';
    $('#customImage').value = '';
  } catch (error) {
    status.textContent = error.name === 'QuotaExceededError'
      ? '저장 공간이 부족해요. 그림 파일 없이 다시 저장해 보세요.'
      : (error.name === 'SecurityError' ? '이 브라우저에서 저장할 수 없어요.' : error.message);
  } finally {
    button.disabled = false;
  }
});
renderFilters();
renderWords();
const typingPractice = createTypingPractice($('#typing'));
if (/^(#guide|#results|#typing)$/.test(location.hash)) switchView(location.hash.slice(1));
