/*
 * 🇰🇷 TIẾNG HÀN – ngôn ngữ học thứ hai (chọn "한국어" trên trang chủ)
 * KO: từ tiếng Anh → [chữ Hangul, phiên âm Latin (Revised Romanization)]
 * Khoá 'chủĐề:Từ' dùng khi một từ tiếng Anh có nghĩa khác nhau theo chủ đề (Orange = màu cam / quả cam).
 */
const KO = {
  // Số đếm (số thuần Hàn – dùng khi đếm đồ vật)
  One: ['하나', 'hana'], Two: ['둘', 'dul'], Three: ['셋', 'set'], Four: ['넷', 'net'], Five: ['다섯', 'daseot'],
  Six: ['여섯', 'yeoseot'], Seven: ['일곱', 'ilgop'], Eight: ['여덟', 'yeodeol'], Nine: ['아홉', 'ahop'], Ten: ['열', 'yeol'],
  // Màu
  Red: ['빨간색', 'ppalgansaek'], 'colors:Orange': ['주황색', 'juhwangsaek'], Yellow: ['노란색', 'noransaek'],
  Green: ['초록색', 'choroksaek'], Blue: ['파란색', 'paransaek'], Purple: ['보라색', 'borasaek'], Pink: ['분홍색', 'bunhongsaek'],
  Brown: ['갈색', 'galsaek'], Black: ['검은색', 'geomeunsaek'], White: ['흰색', 'huinsaek'],
  // Hình
  Circle: ['동그라미', 'donggeurami'], Square: ['네모', 'nemo'], Triangle: ['세모', 'semo'], Rectangle: ['직사각형', 'jiksagakhyeong'],
  Star: ['별', 'byeol'], Heart: ['하트', 'hateu'], Oval: ['타원', 'tawon'], Diamond: ['마름모', 'mareummo'],
  // Vật nuôi
  Dog: ['강아지', 'gangaji'], Cat: ['고양이', 'goyangi'], Bird: ['새', 'sae'], Fish: ['물고기', 'mulgogi'], Duck: ['오리', 'ori'],
  Cow: ['소', 'so'], Pig: ['돼지', 'dwaeji'], Horse: ['말', 'mal'], 'animals:Chicken': ['닭', 'dak'], Sheep: ['양', 'yang'],
  Goat: ['염소', 'yeomso'], Rabbit: ['토끼', 'tokki'],
  // Vườn thú
  Lion: ['사자', 'saja'], Tiger: ['호랑이', 'horangi'], Elephant: ['코끼리', 'kokkiri'], Monkey: ['원숭이', 'wonsungi'],
  Giraffe: ['기린', 'girin'], Zebra: ['얼룩말', 'eollungmal'], Bear: ['곰', 'gom'], Panda: ['판다', 'panda'],
  Kangaroo: ['캥거루', 'kaenggeoru'], Hippo: ['하마', 'hama'], Crocodile: ['악어', 'ageo'], Snake: ['뱀', 'baem'],
  // Biển
  Whale: ['고래', 'gorae'], Dolphin: ['돌고래', 'dolgorae'], Shark: ['상어', 'sangeo'], Octopus: ['문어', 'muneo'], Crab: ['게', 'ge'],
  Turtle: ['거북이', 'geobugi'], Shrimp: ['새우', 'saeu'], Squid: ['오징어', 'ojingeo'], Shell: ['조개', 'jogae'], Penguin: ['펭귄', 'penggwin'],
  // Côn trùng
  Butterfly: ['나비', 'nabi'], Bee: ['벌', 'beol'], Ant: ['개미', 'gaemi'], Ladybug: ['무당벌레', 'mudangbeolle'], Spider: ['거미', 'geomi'],
  Snail: ['달팽이', 'dalpaengi'], Caterpillar: ['애벌레', 'aebeolle'], Mosquito: ['모기', 'mogi'], Cricket: ['귀뚜라미', 'gwitturami'],
  // Xe cộ
  Car: ['자동차', 'jadongcha'], Bus: ['버스', 'beoseu'], Bicycle: ['자전거', 'jajeongeo'], Motorbike: ['오토바이', 'otobai'],
  Truck: ['트럭', 'teureok'], Taxi: ['택시', 'taeksi'], 'Fire truck': ['소방차', 'sobangcha'], Ambulance: ['구급차', 'gugeupcha'],
  'Police car': ['경찰차', 'gyeongchalcha'], 'Rescue truck': ['견인차', 'gyeonincha'], 'Garbage truck': ['쓰레기차', 'sseuregicha'], Train: ['기차', 'gicha'], Plane: ['비행기', 'bihaenggi'], Helicopter: ['헬리콥터', 'hellikopteo'],
  Boat: ['보트', 'boteu'], Ship: ['배', 'bae'],
  // Xe công trình
  Excavator: ['굴착기', 'gulchakgi'], Bulldozer: ['불도저', 'buldojeo'], 'Dump truck': ['덤프트럭', 'deompeuteureok'],
  'Concrete truck': ['레미콘', 'remikon'], Roller: ['롤러', 'rolleo'], Crane: ['크레인', 'keurein'], Forklift: ['지게차', 'jigecha'],
  Worker: ['건설 노동자', 'geonseol nodongja'], 'Tower crane': ['타워크레인', 'tawokeurein'],
  // Từ trong bảng chữ cái (hiện trong Từ điển hình ảnh)
  Hat: ['모자', 'moja'], Moon: ['달', 'dal'], 'alphabet:Orange': ['오렌지', 'orenji'], Queen: ['여왕', 'yeowang'],
  Sun: ['해', 'hae'], Tree: ['나무', 'namu'], Umbrella: ['우산', 'usan'], Van: ['승합차', 'seunghapcha'],
  Watch: ['손목시계', 'sonmoksigye'], Box: ['상자', 'sangja'],
  // Trái cây, rau
  Apple: ['사과', 'sagwa'], Banana: ['바나나', 'banana'], 'fruits:Orange': ['오렌지', 'orenji'], Grapes: ['포도', 'podo'],
  Watermelon: ['수박', 'subak'], Strawberry: ['딸기', 'ttalgi'], Pineapple: ['파인애플', 'painaepeul'], Mango: ['망고', 'manggo'],
  Cherry: ['체리', 'cheri'], Lemon: ['레몬', 'remon'], Pear: ['배', 'bae'], Peach: ['복숭아', 'boksunga'],
  Carrot: ['당근', 'danggeun'], Corn: ['옥수수', 'oksusu'], Tomato: ['토마토', 'tomato'], Potato: ['감자', 'gamja'],
  Broccoli: ['브로콜리', 'beurokolli'], Cucumber: ['오이', 'oi'], Onion: ['양파', 'yangpa'], Garlic: ['마늘', 'maneul'],
  Mushroom: ['버섯', 'beoseot'], Eggplant: ['가지', 'gaji'], Chili: ['고추', 'gochu'], Peanut: ['땅콩', 'ttangkong'],
  // Đồ ăn
  Rice: ['밥', 'bap'], Bread: ['빵', 'ppang'], Noodles: ['국수', 'guksu'], Egg: ['달걀', 'dalgyal'], 'food:Chicken': ['치킨', 'chikin'],
  Soup: ['국', 'guk'], Milk: ['우유', 'uyu'], Water: ['물', 'mul'], Juice: ['주스', 'juseu'], Cake: ['케이크', 'keikeu'],
  Cookie: ['쿠키', 'kuki'], 'Ice cream': ['아이스크림', 'aiseukeurim'], Candy: ['사탕', 'satang'], Pizza: ['피자', 'pija'],
  // Cơ thể
  Head: ['머리', 'meori'], Hair: ['머리카락', 'meorikarak'], Eyes: ['눈', 'nun'], Ear: ['귀', 'gwi'], Nose: ['코', 'ko'], Mouth: ['입', 'ip'], Face: ['얼굴', 'eolgul'], Hand: ['손', 'son'],
  Arm: ['팔', 'pal'], Leg: ['다리', 'dari'], Foot: ['발', 'bal'], Tooth: ['이', 'i'], Tongue: ['혀', 'hyeo'],
  // Gia đình
  Mother: ['엄마', 'eomma'], Father: ['아빠', 'appa'], Child: ['아이', 'ai'], Uncle: ['삼촌', 'samchon'], Baby: ['아기', 'agi'], Brother: ['형 / 오빠', 'hyeong / oppa'],
  Sister: ['누나 / 언니', 'nuna / eonni'], Grandmother: ['할머니', 'halmeoni'], Grandfather: ['할아버지', 'harabeoji'], Family: ['가족', 'gajok'],
  // Cảm xúc
  Happy: ['기뻐요', 'gippeoyo'], Sad: ['슬퍼요', 'seulpeoyo'], Angry: ['화나요', 'hwanayo'], Scared: ['무서워요', 'museowoyo'],
  Surprised: ['놀라요', 'nollayo'], Sleepy: ['졸려요', 'jollyeoyo'], Sick: ['아파요', 'apayo'], Silly: ['장난꾸러기', 'jangnankkureogi'],
  Excited: ['신나요', 'sinnayo'], Shy: ['부끄러워요', 'bukkeureowoyo'],
  // Hành động
  Run: ['달려요', 'dallyeoyo'], Walk: ['걸어요', 'georeoyo'], Swim: ['수영해요', 'suyeonghaeyo'], Dance: ['춤춰요', 'chumchwoyo'],
  Clap: ['박수 쳐요', 'baksu chyeoyo'], Wave: ['손 흔들어요', 'son heundeureoyo'], 'Ride a bike': ['자전거 타요', 'jajeongeo tayo'],
  Read: ['읽어요', 'ilgeoyo'], Write: ['써요', 'sseoyo'], Climb: ['올라가요', 'ollagayo'], Eat: ['먹어요', 'meogeoyo'], Sleep: ['자요', 'jayo'],
  // Quần áo
  'T-shirt': ['티셔츠', 'tisyeocheu'], Pants: ['바지', 'baji'], Shorts: ['반바지', 'banbaji'], Dress: ['원피스', 'wonpiseu'],
  Jacket: ['재킷', 'jaekit'], Socks: ['양말', 'yangmal'], Shoes: ['신발', 'sinbal'], Boots: ['장화', 'janghwa'], Cap: ['모자', 'moja'],
  Scarf: ['목도리', 'mokdori'], Gloves: ['장갑', 'janggap'], Glasses: ['안경', 'angyeong'],
  // Nhà
  House: ['집', 'jip'], Door: ['문', 'mun'], Bed: ['침대', 'chimdae'], Chair: ['의자', 'uija'], Sofa: ['소파', 'sopa'],
  TV: ['텔레비전', 'tellebijeon'], Light: ['전등', 'jeondeung'], Clock: ['시계', 'sigye'], Key: ['열쇠', 'yeolsoe'],
  Bathtub: ['욕조', 'yokjo'], Cup: ['컵', 'keop'], Spoon: ['숟가락', 'sutgarak'],
  // Đồ chơi
  Ball: ['공', 'gong'], 'Teddy bear': ['곰 인형', 'gom inhyeong'], Kite: ['연', 'yeon'], Balloon: ['풍선', 'pungseon'],
  Blocks: ['블록', 'beullok'], Robot: ['로봇', 'robot'], 'Yo-yo': ['요요', 'yoyo'], 'Toy car': ['장난감 자동차', 'jangnangam jadongcha'],
  Puzzle: ['퍼즐', 'peojeul'], Dice: ['주사위', 'jusawi'], Drum: ['북', 'buk'],
  // Trường học
  Book: ['책', 'chaek'], Pencil: ['연필', 'yeonpil'], Pen: ['볼펜', 'bolpen'], Crayon: ['크레파스', 'keurepaseu'], Ruler: ['자', 'ja'],
  Scissors: ['가위', 'gawi'], Bag: ['가방', 'gabang'], Notebook: ['공책', 'gongchaek'], Paint: ['물감', 'mulgam'], Computer: ['컴퓨터', 'keompyuteo'],
  // Nghề nghiệp
  Doctor: ['의사', 'uisa'], Teacher: ['선생님', 'seonsaengnim'], Farmer: ['농부', 'nongbu'], Cook: ['요리사', 'yorisa'],
  'Police officer': ['경찰관', 'gyeongchalgwan'], Firefighter: ['소방관', 'sobanggwan'], Pilot: ['조종사', 'jojongsa'],
  Singer: ['가수', 'gasu'], Artist: ['화가', 'hwaga'], Scientist: ['과학자', 'gwahakja'], Astronaut: ['우주 비행사', 'uju bihaengsa'],
  // Âm nhạc
  Piano: ['피아노', 'piano'], Guitar: ['기타', 'gita'], 'music:Drum': ['드럼', 'deureom'], Violin: ['바이올린', 'baiollin'],
  Trumpet: ['트럼펫', 'teureompet'], Saxophone: ['색소폰', 'saeksopon'], Bell: ['종', 'jong'], Microphone: ['마이크', 'maikeu'], Song: ['노래', 'norae'],
  // Thời tiết
  Sunny: ['맑아요', 'malgayo'], Cloudy: ['흐려요', 'heuryeoyo'], Rainy: ['비가 와요', 'biga wayo'], Windy: ['바람이 불어요', 'barami bureoyo'],
  Snowy: ['눈이 와요', 'nuni wayo'], Stormy: ['폭풍이 불어요', 'pokpungi bureoyo'], Rainbow: ['무지개', 'mujigae'],
  Hot: ['더워요', 'deowoyo'], Cold: ['추워요', 'chuwoyo'], Foggy: ['안개가 꼈어요', 'angaega kkyeosseoyo'],
};

// Câu đọc vui (tiếng kêu) khi chạm vào thẻ ở chế độ tiếng Hàn
// Tên chủ đề bằng tiếng Hàn
const KO_TOPIC = {
  hangul: '한글', numbers: '숫자', colors: '색깔', shapes: '모양', animals: '동물 친구', zoo: '동물원', sea: '바다 동물',
  bugs: '곤충', vehicles: '탈것', fruits: '과일', vegetables: '채소', food: '음식', body: '몸',
  family: '가족', feelings: '기분', actions: '동작', clothes: '옷', home: '우리 집', toys: '장난감', school: '학교',
  jobs: '직업', music: '음악', weather: '날씨',
};

/*
 * Chủ đề HANGUL (thay cho ABC khi học tiếng Hàn): 14 phụ âm + 10 nguyên âm.
 * [chữ, tên chữ, âm, từ ví dụ, phiên âm, emoji, nghĩa, [từ ví dụ thêm cho video]]
 */
const HANGUL = [
  ['ㄱ', '기역', 'g', '가방', 'gabang', '🎒', 'Cái cặp', [['기차', '🚆'], ['곰', '🐻']]],
  ['ㄴ', '니은', 'n', '나비', 'nabi', '🦋', 'Con bướm', [['눈', '👀'], ['노래', '🎵']]],
  ['ㄷ', '디귿', 'd', '다람쥐', 'daramjwi', '🐿️', 'Con sóc', [['달', '🌙'], ['돼지', '🐷']]],
  ['ㄹ', '리을', 'r / l', '라면', 'ramyeon', '🍜', 'Mì', [['로봇', '🤖'], ['레몬', '🍋']]],
  ['ㅁ', '미음', 'm', '모자', 'moja', '🧢', 'Cái mũ', [['물', '💧'], ['말', '🐴']]],
  ['ㅂ', '비읍', 'b', '바나나', 'banana', '🍌', 'Quả chuối', [['버스', '🚌'], ['별', '⭐']]],
  ['ㅅ', '시옷', 's', '사과', 'sagwa', '🍎', 'Quả táo', [['사자', '🦁'], ['소', '🐮']]],
  ['ㅇ', '이응', '– / ng', '오리', 'ori', '🦆', 'Con vịt', [['우유', '🥛'], ['오이', '🥒']]],
  ['ㅈ', '지읒', 'j', '자동차', 'jadongcha', '🚗', 'Ô tô', [['집', '🏠'], ['자전거', '🚲']]],
  ['ㅊ', '치읓', 'ch', '치즈', 'chijeu', '🧀', 'Phô mai', [['책', '📚'], ['체리', '🍒']]],
  ['ㅋ', '키읔', 'k', '코끼리', 'kokkiri', '🐘', 'Con voi', [['코', '👃'], ['케이크', '🎂']]],
  ['ㅌ', '티읕', 't', '토끼', 'tokki', '🐰', 'Con thỏ', [['토마토', '🍅'], ['트럭', '🚚']]],
  ['ㅍ', '피읖', 'p', '포도', 'podo', '🍇', 'Quả nho', [['피자', '🍕'], ['펭귄', '🐧']]],
  ['ㅎ', '히읗', 'h', '하마', 'hama', '🦛', 'Hà mã', [['해', '☀️'], ['호랑이', '🐯']]],
  ['ㅏ', '아', 'a', '아기', 'agi', '👶', 'Em bé', [['아빠', '👨'], ['사과', '🍎']]],
  ['ㅑ', '야', 'ya', '야구', 'yagu', '⚾', 'Bóng chày', [['야자수', '🌴'], ['양', '🐑']]],
  ['ㅓ', '어', 'eo', '어부', 'eobu', '🎣', 'Ngư dân', [['엄마', '👩'], ['거미', '🕷️']]],
  ['ㅕ', '여', 'yeo', '여우', 'yeou', '🦊', 'Con cáo', [['연필', '✏️'], ['별', '⭐']]],
  ['ㅗ', '오', 'o', '오이', 'oi', '🥒', 'Dưa chuột', [['오리', '🦆'], ['고래', '🐳']]],
  ['ㅛ', '요', 'yo', '요리', 'yori', '🍳', 'Nấu ăn', [['요요', '🪀'], ['교실', '🏫']]],
  ['ㅜ', '우', 'u', '우유', 'uyu', '🥛', 'Sữa', [['구름', '☁️'], ['풍선', '🎈']]],
  ['ㅠ', '유', 'yu', '유령', 'yuryeong', '👻', 'Con ma', [['우유', '🥛'], ['휴지', '🧻']]],
  ['ㅡ', '으', 'eu', '그림', 'geurim', '🖼️', 'Bức tranh', [['크레인', '🏗️'], ['드럼', '🥁']]],
  ['ㅣ', '이', 'i', '기차', 'gicha', '🚆', 'Tàu hoả', [['기린', '🦒'], ['이', '🦷']]],
];

TOPICS.push({
  id: 'hangul', en: 'Hangul', vi: 'Chữ Hàn', icon: '🇰🇷', color: '#FFC9DE', dark: '#C2185B', only: 'ko', face: 'big',
  items: HANGUL.map(([big, name, sound, word, rom, emoji, vi, more]) => ({
    big, koName: name, sound, word, ko: [word, rom], emoji, vi,
    sayKo: `${name}.|${word}.`,
    examples: [{ word, emoji }].concat(more.map(([w, e]) => ({ word: w, emoji: e }))),
  })),
});
TOPICS.find((t) => t.id === 'alphabet').only = 'en';
TOPICS.find((t) => t.id === 'hangul').icon = '가';
TOPIC_GROUPS[0].ids.splice(1, 0, 'hangul');

// Gắn từ tiếng Hàn vào từng từ của mọi chủ đề
TOPICS.forEach((t) => {
  t.ko = t.ko || KO_TOPIC[t.id] || t.en;
  t.items.forEach((it) => {
    if (!it.ko) it.ko = KO[`${t.id}:${it.word}`] || KO[it.word];
    if (t.id === 'numbers' && it.ko) {
      // Đếm to bằng tiếng Hàn: 하나, 둘, 셋. 셋!
      const names = NUM_WORDS.slice(0, it.count).map((w) => KO[w][0]);
      it.sayKo = it.count === 1 ? '하나!' : `${names.join(', ')}. ${it.ko[0]}!`;
    }
  });
});

// Câu khen, câu hỏi trò chơi bằng tiếng Hàn
const KO_PRAISE = ['잘했어요!', '최고예요!', '멋져요!', '와! 맞아요!', '대단해요!', '참 잘했어요!'];
const KO_TEXT = {
  find: '{x} 어디 있어요?',
  pop: '{x}! 풍선을 터뜨려요!',
  pairsSame: '같은 그림 두 개를 찾아요!',
  match: '그림과 글자를 맞춰요!',
  memory: '짝을 찾아요!',
  didIt: '해냈어요!',
  theEnd: '끝! 잘 봤어요!',
  tryAgain: '다시 해 봐요!',
  hello: '안녕하세요! 한국어를 배워요!',
  sing: '노래해요!',
  story: '이야기 시간!',
  breakTime: '쉬는 시간이에요! 오늘 정말 잘했어요!',
  voiceTest: '안녕하세요! 같이 배워요!',
};
