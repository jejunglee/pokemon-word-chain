const customWordKey = 'pokemon-word-chain.custom-words.v1';
const customWordPattern = /^[가-힣]{1,20}$/u;
const classroomImagePattern = /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/;
function isClassroomWord(entry) {
  return !!entry && typeof entry.word === 'string' && customWordPattern.test(entry.word) &&
    [1, 2, 3].includes(entry.tier) &&
    (entry.image === '' || (typeof entry.image === 'string' && entry.image.length <= 220000 && classroomImagePattern.test(entry.image)));
}
function readClassroomWords() {
  try {
    const saved = JSON.parse(localStorage.getItem(customWordKey) || '[]');
    return Array.isArray(saved) ? saved.filter(isClassroomWord) : [];
  } catch {
    return [];
  }
}
function saveClassroomWords(words) {
  localStorage.setItem(customWordKey, JSON.stringify(words));
}
function classroomImage(file) {
  if (!file) return Promise.resolve('');
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) {
    return Promise.reject(new Error('10MB 이하 JPG, PNG, WEBP 그림을 골라 주세요.'));
  }
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    const failed = () => reject(new Error('그림을 열지 못했어요. 다른 파일을 골라 주세요.'));
    image.onload = () => {
      try {
        const scale = Math.min(1, 320 / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        const data = canvas.toDataURL('image/jpeg', 0.82);
        if (data.length > 220000 || !classroomImagePattern.test(data)) return failed();
        resolve(data);
      } catch {
        failed();
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      failed();
    };
    image.src = url;
  });
}
