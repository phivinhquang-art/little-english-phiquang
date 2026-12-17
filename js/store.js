/* Lưu cài đặt, tiến độ học và sao trong localStorage của trình duyệt */

const Store = (() => {
  const KEY = 'littleEnglish.v2';
  // lang: 'en' = giao diện tiếng Anh, 'vi' = giao diện tiếng Việt + hiện nghĩa tiếng Việt
  // photos: hiện ảnh thật; scenery: nền chuyển động
  // target: ngôn ngữ bé đang học – 'en' tiếng Anh, 'ko' tiếng Hàn
  const DEFAULT_SETTINGS = { lang: 'en', target: 'en', rate: 0.8, sfx: true, level: 'easy', breakMin: 15, photos: true, scenery: true };

  let data = {};
  try { data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { data = {}; }
  data = {
    learned: data.learned || {},   // { topicId: ['Dog', 'Cat', ...] }
    plays: data.plays || {},       // { topicId: { find: 3, match: 1, pop: 5 } }
    stars: data.stars || 0,        // tổng số sao bé đã nhận
    lessons: data.lessons || [],   // bài học đã xong, dạng 'en:2-1' / 'ko:2-1'
    // "Từ đang học" bố mẹ chọn trong Từ điển, dạng 'animals:Dog' (chủ đề Diggers cũ đã gộp vào vehicles)
    // (đổi tên cũ: Grandma → Grandmother, Grandpa → Grandfather)
    myWords: (data.myWords || []).map((k) => k.replace(/^construction:/, 'vehicles:')
      .replace(/^family:Grandma$/, 'family:Grandmother').replace(/^family:Grandpa$/, 'family:Grandfather')),
    settings: { ...DEFAULT_SETTINGS, ...(data.settings || {}) },
  };

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* bộ nhớ bị chặn: bỏ qua */ }
  }

  return {
    get settings() { return data.settings; },
    set(key, value) { data.settings[key] = value; save(); },
    learned(topicId) { return data.learned[topicId] || []; },
    plays(topicId) { return data.plays[topicId] || {}; },
    markLearned(topicId, word) {
      const list = data.learned[topicId] || (data.learned[topicId] = []);
      if (!list.includes(word)) { list.push(word); save(); }
    },
    addPlay(topicId, game) {
      const p = data.plays[topicId] || (data.plays[topicId] = {});
      p[game] = (p[game] || 0) + 1;
      save();
    },
    get stars() { return data.stars; },
    addStar() { data.stars++; save(); },
    lessonDone(id) { return data.lessons.includes(`${data.settings.target}:${id}`); },
    /* Đánh dấu bài học đã xong. Trả về true nếu đây là lần đầu. */
    finishLesson(id) {
      const key = `${data.settings.target}:${id}`;
      if (data.lessons.includes(key)) return false;
      data.lessons.push(key);
      save();
      return true;
    },
    /* Từ đang học: danh sách khoá 'chủ đề:từ' theo thứ tự đã chọn */
    get myWords() { return data.myWords; },
    isMyWord(key) { return data.myWords.includes(key); },
    /* Bật / tắt một từ. Trả về true nếu từ vừa được thêm. */
    toggleMyWord(key) {
      const i = data.myWords.indexOf(key);
      if (i >= 0) data.myWords.splice(i, 1); else data.myWords.push(key);
      save();
      return i < 0;
    },
    /* Chọn / bỏ chọn một từ (dùng khi chọn nhiều từ bằng Shift) */
    setMyWord(key, on) {
      const i = data.myWords.indexOf(key);
      if (on && i < 0) data.myWords.push(key);
      if (!on && i >= 0) data.myWords.splice(i, 1);
      save();
    },
    clearMyWords() { data.myWords = []; save(); },
    // Xoá tiến độ không xoá danh sách "Từ đang học" (đó là lựa chọn của bố mẹ, không phải tiến độ)
    resetProgress() { data.learned = {}; data.plays = {}; data.stars = 0; data.lessons = []; save(); },
  };
})();

const isVi = () => Store.settings.lang === 'vi';
const learnKo = () => Store.settings.target === 'ko';
// Chọn câu theo ngôn ngữ bé đang học: TL('Great job!', '잘했어요!')
const TL = (en, ko) => (learnKo() ? ko : en);
// Chọn chữ theo ngôn ngữ giao diện: L('Try again!', 'Thử lại nhé!')
const L = (en, vi) => (isVi() ? vi : en);
