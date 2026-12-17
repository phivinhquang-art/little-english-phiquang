/*
 * TỪ VỰNG MỞ RỘNG: thêm từ cho các chủ đề cũ + 8 chủ đề mới, kèm tiếng Hàn và IPA cho mọi từ.
 * Viết gọn: X('Từ', 'emoji', 'Nghĩa', 'Hangul', 'phiên âm Hàn', 'IPA')
 * File này chạy sau data.js, ko.js và lessons.js.
 */
(function () {
  const X = (word, emoji, vi, ko, rom, ipa) => ({ word, emoji, vi, ko: [ko, rom], ipa });

  // ----- Thêm từ vào chủ đề có sẵn -----
  const ADD = {
    animals: [
      X('Mouse', '🐭', 'Con chuột', '쥐', 'jwi', 'maʊs'),
      X('Frog', '🐸', 'Con ếch', '개구리', 'gaeguri', 'frɑɡ'),
    ],
    zoo: [
      X('Fox', '🦊', 'Con cáo', '여우', 'yeou', 'fɑks'),
      X('Wolf', '🐺', 'Chó sói', '늑대', 'neukdae', 'wʊlf'),
      X('Deer', '🦌', 'Con hươu', '사슴', 'saseum', 'dɪr'),
      X('Koala', '🐨', 'Gấu túi', '코알라', 'koalla', 'koʊˈɑlə'),
      X('Camel', '🐫', 'Lạc đà', '낙타', 'nakta', 'ˈkæməl'),
      X('Rhino', '🦏', 'Tê giác', '코뿔소', 'koppulso', 'ˈraɪnoʊ'),
      X('Gorilla', '🦍', 'Khỉ đột', '고릴라', 'gorilla', 'ɡəˈrɪlə'),
      X('Hedgehog', '🦔', 'Con nhím', '고슴도치', 'goseumdochi', 'ˈhɛdʒˌhɑɡ'),
      X('Sloth', '🦥', 'Con lười', '나무늘보', 'namuneulbo', 'slɔθ'),
      X('Squirrel', '🐿️', 'Con sóc', '다람쥐', 'daramjwi', 'ˈskwɝəl'),
    ],
    sea: [
      X('Lobster', '🦞', 'Tôm hùm', '바닷가재', 'badatgajae', 'ˈlɑbstər'),
      X('Pufferfish', '🐡', 'Cá nóc', '복어', 'bogeo', 'ˈpʌfərˌfɪʃ'),
      X('Otter', '🦦', 'Rái cá', '수달', 'sudal', 'ˈɑtər'),
    ],
    vehicles: [
      X('Scooter', '🛴', 'Xe trượt scooter', '킥보드', 'kikbodeu', 'ˈskutər'),
      X('Canoe', '🛶', 'Thuyền ca-nô', '카누', 'kanu', 'kəˈnu'),
      X('Cable car', '🚡', 'Cáp treo', '케이블카', 'keibeulka', 'ˈkeɪbəl ˌkɑr'),
      X('Subway', '🚇', 'Tàu điện ngầm', '지하철', 'jihacheol', 'ˈsʌbˌweɪ'),
    ],
    fruits: [
      X('Coconut', '🥥', 'Quả dừa', '코코넛', 'kokoneot', 'ˈkoʊkəˌnʌt'),
      X('Kiwi', '🥝', 'Quả kiwi', '키위', 'kiwi', 'ˈkiwi'),
      X('Avocado', '🥑', 'Quả bơ', '아보카도', 'abokado', 'ˌævəˈkɑdoʊ'),
      X('Melon', '🍈', 'Dưa lưới', '멜론', 'mellon', 'ˈmɛlən'),
    ],
    vegetables: [
      X('Lettuce', '🥬', 'Rau xà lách', '상추', 'sangchu', 'ˈlɛtɪs'),
      X('Sweet potato', '🍠', 'Khoai lang', '고구마', 'goguma', 'ˈswit pəˌteɪtoʊ'),
    ],
    food: [
      X('Sandwich', '🥪', 'Bánh sandwich', '샌드위치', 'saendeuwichi', 'ˈsænwɪtʃ'),
      X('Hamburger', '🍔', 'Bánh hamburger', '햄버거', 'haembeogeo', 'ˈhæmˌbɝɡər'),
      X('Fries', '🍟', 'Khoai tây chiên', '감자튀김', 'gamjatwigim', 'fraɪz'),
      X('Hot dog', '🌭', 'Bánh mì xúc xích', '핫도그', 'hatdogeu', 'ˈhɑt ˌdɔɡ'),
      X('Popcorn', '🍿', 'Bỏng ngô', '팝콘', 'papkon', 'ˈpɑpˌkɔrn'),
      X('Cheese', '🧀', 'Phô mai', '치즈', 'chijeu', 'tʃiz'),
      X('Honey', '🍯', 'Mật ong', '꿀', 'kkul', 'ˈhʌni'),
      X('Dumplings', '🥟', 'Bánh bao, há cảo', '만두', 'mandu', 'ˈdʌmplɪŋz'),
      X('Sushi', '🍣', 'Sushi', '초밥', 'chobap', 'ˈsuʃi'),
      X('Spaghetti', '🍝', 'Mì Ý', '스파게티', 'seupageti', 'spəˈɡɛti'),
      X('Pancakes', '🥞', 'Bánh kếp', '팬케이크', 'paenkeikeu', 'ˈpænˌkeɪks'),
      X('Donut', '🍩', 'Bánh donut', '도넛', 'doneot', 'ˈdoʊˌnʌt'),
      X('Tea', '🍵', 'Trà', '차', 'cha', 'ti'),
    ],
    body: [
      X('Finger', '☝️', 'Ngón tay', '손가락', 'songarak', 'ˈfɪŋɡər'),
      X('Thumb', '👍', 'Ngón tay cái', '엄지', 'eomji', 'θʌm'),
    ],
    family: [
      X('Friends', '👫', 'Bạn bè', '친구', 'chingu', 'frɛndz'),
    ],
    feelings: [
      X('Tired', '😩', 'Mệt', '피곤해요', 'pigonhaeyo', 'ˈtaɪərd'),
      X('Bored', '🥱', 'Chán', '심심해요', 'simsimhaeyo', 'bɔrd'),
      X('Worried', '😟', 'Lo lắng', '걱정돼요', 'geokjeongdwaeyo', 'ˈwɝid'),
      X('Loved', '🥰', 'Được yêu thương', '사랑받아요', 'sarangbadayo', 'lʌvd'),
    ],
    actions: [
      X('Sing', '🎤', 'Hát', '노래해요', 'noraehaeyo', 'sɪŋ'),
      X('Draw', '🎨', 'Vẽ', '그려요', 'geuryeoyo', 'drɔ'),
      X('Cry', '😭', 'Khóc', '울어요', 'ureoyo', 'kraɪ'),
      X('Laugh', '😂', 'Cười', '웃어요', 'useoyo', 'læf'),
      X('Hug', '🤗', 'Ôm', '안아요', 'anayo', 'hʌɡ'),
      X('Think', '🤔', 'Suy nghĩ', '생각해요', 'saenggakhaeyo', 'θɪŋk'),
      X('Drink', '🥤', 'Uống', '마셔요', 'masyeoyo', 'drɪŋk'),
    ],
    clothes: [
      X('Hat', '👒', 'Mũ rộng vành', '모자', 'moja', 'hæt'),
      X('Swimsuit', '🩱', 'Đồ bơi', '수영복', 'suyeongbok', 'ˈswɪmˌsut'),
      X('Sandals', '👡', 'Dép xăng-đan', '샌들', 'saendeul', 'ˈsændəlz'),
      X('Shirt', '👔', 'Áo sơ mi', '셔츠', 'syeocheu', 'ʃɝt'),
    ],
    home: [
      X('Toilet', '🚽', 'Bồn cầu', '변기', 'byeongi', 'ˈtɔɪlət'),
      X('Shower', '🚿', 'Vòi sen', '샤워기', 'syawogi', 'ˈʃaʊər'),
      X('Phone', '📱', 'Điện thoại', '전화기', 'jeonhwagi', 'foʊn'),
      X('Plate', '🍽️', 'Cái đĩa', '접시', 'jeopsi', 'pleɪt'),
      X('Chopsticks', '🥢', 'Đôi đũa', '젓가락', 'jeotgarak', 'ˈtʃɑpˌstɪks'),
      X('Bowl', '🥣', 'Cái bát', '그릇', 'geureut', 'boʊl'),
      X('Soap', '🧼', 'Xà phòng', '비누', 'binu', 'soʊp'),
      X('Broom', '🧹', 'Cái chổi', '빗자루', 'bitjaru', 'brum'),
    ],
    toys: [
      X('Skateboard', '🛹', 'Ván trượt', '스케이트보드', 'seukeiteubodeu', 'ˈskeɪtˌbɔrd'),
      X('Toy train', '🚂', 'Tàu hoả đồ chơi', '장난감 기차', 'jangnangam gicha', 'ˈtɔɪ ˌtreɪn'),
      X('Castle', '🏰', 'Lâu đài', '성', 'seong', 'ˈkæsəl'),
    ],
    school: [
      X('Globe', '🌍', 'Quả địa cầu', '지구본', 'jigubon', 'ɡloʊb'),
      X('Paper', '📄', 'Tờ giấy', '종이', 'jongi', 'ˈpeɪpər'),
      X('School bus', '🚌', 'Xe buýt trường học', '스쿨버스', 'seukulbeoseu', 'ˈskul ˌbʌs'),
    ],
    jobs: [
      X('Mechanic', '👨‍🔧', 'Thợ sửa xe', '정비사', 'jeongbisa', 'məˈkænɪk'),
      X('Office worker', '👩‍💼', 'Nhân viên văn phòng', '회사원', 'hoesawon', 'ˈɔfɪs ˌwɝkər'),
      X('Student', '👩‍🎓', 'Học sinh', '학생', 'haksaeng', 'ˈstudənt'),
      X('Detective', '🕵️', 'Thám tử', '탐정', 'tamjeong', 'dɪˈtɛktɪv'),
    ],
    music: [
      X('Banjo', '🪕', 'Đàn banjo', '밴조', 'baenjo', 'ˈbænˌdʒoʊ'),
      X('Headphones', '🎧', 'Tai nghe', '헤드폰', 'hedeupon', 'ˈhɛdˌfoʊnz'),
      X('Radio', '📻', 'Đài radio', '라디오', 'radio', 'ˈreɪdiˌoʊ'),
    ],
    weather: [
      X('Lightning', '⚡', 'Tia chớp', '번개', 'beongae', 'ˈlaɪtnɪŋ'),
      X('Tornado', '🌪️', 'Lốc xoáy', '회오리바람', 'hoeoribaram', 'tɔrˈneɪdoʊ'),
      X('Snowman', '⛄', 'Người tuyết', '눈사람', 'nunsaram', 'ˈsnoʊˌmæn'),
      X('Umbrella', '☂️', 'Cái ô', '우산', 'usan', 'ʌmˈbrɛlə'),
    ],
  };
  const ADD_COLORS = [
    { word: 'Gray', swatch: '#9E9E9E', vi: 'Màu xám', ko: ['회색', 'hoesaek'], ipa: 'ɡreɪ' },
    { word: 'Gold', swatch: '#FFC107', vi: 'Màu vàng kim', ko: ['금색', 'geumsaek'], ipa: 'ɡoʊld' },
    { word: 'Silver', swatch: '#C0C0C0', vi: 'Màu bạc', ko: ['은색', 'eunsaek'], ipa: 'ˈsɪlvər' },
  ];

  // ----- Chủ đề mới -----
  const NEW_TOPICS = [
    { id: 'nature', en: 'Nature', vi: 'Thiên nhiên', ko: '자연', icon: '🌳', color: '#C8F0B8', dark: '#2E7D32', items: [
      X('Tree', '🌳', 'Cái cây', '나무', 'namu', 'tri'),
      X('Flower', '🌸', 'Bông hoa', '꽃', 'kkot', 'ˈflaʊər'),
      X('Grass', '🌿', 'Cỏ', '풀', 'pul', 'ɡræs'),
      X('Leaf', '🍃', 'Chiếc lá', '나뭇잎', 'namunnip', 'lif'),
      X('Sunflower', '🌻', 'Hoa hướng dương', '해바라기', 'haebaragi', 'ˈsʌnˌflaʊər'),
      X('Rose', '🌹', 'Hoa hồng', '장미', 'jangmi', 'roʊz'),
      X('Cactus', '🌵', 'Cây xương rồng', '선인장', 'seoninjang', 'ˈkæktəs'),
      X('Pine tree', '🌲', 'Cây thông', '소나무', 'sonamu', 'ˈpaɪn ˌtri'),
      X('Mountain', '⛰️', 'Ngọn núi', '산', 'san', 'ˈmaʊntən'),
      X('Volcano', '🌋', 'Núi lửa', '화산', 'hwasan', 'vɑlˈkeɪnoʊ'),
      X('River', '🏞️', 'Dòng sông', '강', 'gang', 'ˈrɪvər'),
      X('Sea', '🌊', 'Biển', '바다', 'bada', 'si'),
      X('Beach', '🏖️', 'Bãi biển', '해변', 'haebyeon', 'bitʃ'),
      X('Island', '🏝️', 'Hòn đảo', '섬', 'seom', 'ˈaɪlənd'),
    ] },
    { id: 'space', en: 'Space', vi: 'Vũ trụ', ko: '우주', icon: '🚀', color: '#C5CAE9', dark: '#283593', items: [
      X('Sun', '☀️', 'Mặt trời', '해', 'hae', 'sʌn'),
      X('Moon', '🌙', 'Mặt trăng', '달', 'dal', 'mun'),
      X('Star', '⭐', 'Ngôi sao', '별', 'byeol', 'stɑr'),
      X('Earth', '🌍', 'Trái đất', '지구', 'jigu', 'ɝθ'),
      X('Planet', '🪐', 'Hành tinh', '행성', 'haengseong', 'ˈplænɪt'),
      X('Rocket', '🚀', 'Tên lửa', '로켓', 'roket', 'ˈrɑkɪt'),
      X('Astronaut', '👨‍🚀', 'Phi hành gia', '우주 비행사', 'uju bihaengsa', 'ˈæstrəˌnɔt'),
      X('Comet', '☄️', 'Sao chổi', '혜성', 'hyeseong', 'ˈkɑmɪt'),
      X('UFO', '🛸', 'Đĩa bay', '유에프오', 'yuepeuo', 'ˌjuˌɛfˈoʊ'),
      X('Satellite', '🛰️', 'Vệ tinh', '인공위성', 'ingongwiseong', 'ˈsætəˌlaɪt'),
      X('Telescope', '🔭', 'Kính thiên văn', '망원경', 'mangwongyeong', 'ˈtɛləˌskoʊp'),
      X('Alien', '👽', 'Người ngoài hành tinh', '외계인', 'oegyein', 'ˈeɪliən'),
    ] },
    { id: 'sports', en: 'Sports', vi: 'Thể thao', ko: '운동', icon: '⚽', color: '#B2EBF2', dark: '#00838F', items: [
      X('Soccer', '⚽', 'Bóng đá', '축구', 'chukgu', 'ˈsɑkər'),
      X('Basketball', '🏀', 'Bóng rổ', '농구', 'nonggu', 'ˈbæskɪtˌbɔl'),
      X('Baseball', '⚾', 'Bóng chày', '야구', 'yagu', 'ˈbeɪsˌbɔl'),
      X('Tennis', '🎾', 'Quần vợt', '테니스', 'teniseu', 'ˈtɛnɪs'),
      X('Volleyball', '🏐', 'Bóng chuyền', '배구', 'baegu', 'ˈvɑliˌbɔl'),
      X('Badminton', '🏸', 'Cầu lông', '배드민턴', 'baedeuminteon', 'ˈbædˌmɪntən'),
      X('Ping-pong', '🏓', 'Bóng bàn', '탁구', 'takgu', 'ˈpɪŋˌpɑŋ'),
      X('Bowling', '🎳', 'Bowling', '볼링', 'bolling', 'ˈboʊlɪŋ'),
      X('Golf', '⛳', 'Golf', '골프', 'golpeu', 'ɡɑlf'),
      X('Swimming', '🏊', 'Bơi lội', '수영', 'suyeong', 'ˈswɪmɪŋ'),
      X('Skating', '⛸️', 'Trượt băng', '스케이트', 'seukeiteu', 'ˈskeɪtɪŋ'),
      X('Skiing', '⛷️', 'Trượt tuyết', '스키', 'seuki', 'ˈskiɪŋ'),
      X('Boxing', '🥊', 'Đấm bốc', '권투', 'gwontu', 'ˈbɑksɪŋ'),
      X('Medal', '🏅', 'Huy chương', '메달', 'medal', 'ˈmɛdəl'),
    ] },
    { id: 'places', en: 'Places', vi: 'Địa điểm', ko: '장소', icon: '🏫', color: '#FFE0B2', dark: '#E65100', items: [
      X('Home', '🏠', 'Nhà', '집', 'jip', 'hoʊm'),
      X('School', '🏫', 'Trường học', '학교', 'hakgyo', 'skul'),
      X('Hospital', '🏥', 'Bệnh viện', '병원', 'byeongwon', 'ˈhɑspɪtəl'),
      X('Park', '⛲', 'Công viên', '공원', 'gongwon', 'pɑrk'),
      X('Supermarket', '🛒', 'Siêu thị', '마트', 'mateu', 'ˈsupərˌmɑrkɪt'),
      X('Bank', '🏦', 'Ngân hàng', '은행', 'eunhaeng', 'bæŋk'),
      X('Post office', '🏤', 'Bưu điện', '우체국', 'ucheguk', 'ˈpoʊst ˌɔfɪs'),
      X('Restaurant', '🍴', 'Nhà hàng', '식당', 'sikdang', 'ˈrɛstəˌrɑnt'),
      X('Hotel', '🏨', 'Khách sạn', '호텔', 'hotel', 'hoʊˈtɛl'),
      X('Stadium', '🏟️', 'Sân vận động', '경기장', 'gyeonggijang', 'ˈsteɪdiəm'),
      X('Zoo', '🦒', 'Vườn thú', '동물원', 'dongmurwon', 'zu'),
      X('Farm', '🐄', 'Nông trại', '농장', 'nongjang', 'fɑrm'),
      X('Airport', '✈️', 'Sân bay', '공항', 'gonghang', 'ˈɛrˌpɔrt'),
      X('Fire station', '🚒', 'Trạm cứu hoả', '소방서', 'sobangseo', 'ˈfaɪər ˌsteɪʃən'),
    ] },
    { id: 'time', en: 'Seasons & Time', vi: 'Mùa và thời gian', ko: '계절과 시간', icon: '🍂', color: '#FFCCBC', dark: '#BF360C', items: [
      X('Spring', '🌸', 'Mùa xuân', '봄', 'bom', 'sprɪŋ'),
      X('Summer', '🏖️', 'Mùa hè', '여름', 'yeoreum', 'ˈsʌmər'),
      X('Autumn', '🍂', 'Mùa thu', '가을', 'gaeul', 'ˈɔtəm'),
      X('Winter', '⛄', 'Mùa đông', '겨울', 'gyeoul', 'ˈwɪntər'),
      X('Morning', '🌅', 'Buổi sáng', '아침', 'achim', 'ˈmɔrnɪŋ'),
      X('Noon', '🕛', 'Buổi trưa', '정오', 'jeongo', 'nun'),
      X('Evening', '🌆', 'Buổi tối', '저녁', 'jeonyeok', 'ˈivnɪŋ'),
      X('Night', '🌃', 'Ban đêm', '밤', 'bam', 'naɪt'),
      X('Today', '📅', 'Hôm nay', '오늘', 'oneul', 'təˈdeɪ'),
    ] },
    { id: 'party', en: 'Birthday Party', vi: 'Tiệc sinh nhật', ko: '생일 파티', icon: '🎂', color: '#F8BBD0', dark: '#C2185B', items: [
      X('Cake', '🎂', 'Bánh kem', '케이크', 'keikeu', 'keɪk'),
      X('Candle', '🕯️', 'Cây nến', '촛불', 'chotbul', 'ˈkændəl'),
      X('Gift', '🎁', 'Quà tặng', '선물', 'seonmul', 'ɡɪft'),
      X('Balloon', '🎈', 'Bóng bay', '풍선', 'pungseon', 'bəˈlun'),
      X('Party', '🎉', 'Bữa tiệc', '파티', 'pati', 'ˈpɑrti'),
      X('Party hat', '🥳', 'Mũ sinh nhật', '고깔모자', 'gokkalmoja', 'ˈpɑrti ˌhæt'),
      X('Card', '💌', 'Tấm thiệp', '카드', 'kadeu', 'kɑrd'),
      X('Cupcake', '🧁', 'Bánh cupcake', '컵케이크', 'keopkeikeu', 'ˈkʌpˌkeɪk'),
      X('Lollipop', '🍭', 'Kẹo mút', '막대사탕', 'makdaesatang', 'ˈlɑliˌpɑp'),
      X('Confetti', '🎊', 'Pháo giấy', '꽃가루', 'kkotgaru', 'kənˈfɛti'),
    ] },
    { id: 'birds', en: 'Birds', vi: 'Các loài chim', ko: '새', icon: '🦜', color: '#B2DFDB', dark: '#00695C', items: [
      X('Owl', '🦉', 'Con cú', '부엉이', 'bueongi', 'aʊl'),
      X('Parrot', '🦜', 'Con vẹt', '앵무새', 'aengmusae', 'ˈpærət'),
      X('Eagle', '🦅', 'Đại bàng', '독수리', 'doksuri', 'ˈiɡəl'),
      X('Swan', '🦢', 'Thiên nga', '백조', 'baekjo', 'swɑn'),
      X('Flamingo', '🦩', 'Chim hồng hạc', '플라밍고', 'peullamingo', 'fləˈmɪŋɡoʊ'),
      X('Peacock', '🦚', 'Con công', '공작', 'gongjak', 'ˈpiˌkɑk'),
      X('Dove', '🕊️', 'Chim bồ câu', '비둘기', 'bidulgi', 'dʌv'),
      X('Rooster', '🐓', 'Gà trống', '수탉', 'sutak', 'ˈrustər'),
      X('Chick', '🐥', 'Gà con', '병아리', 'byeongari', 'tʃɪk'),
      X('Penguin', '🐧', 'Chim cánh cụt', '펭귄', 'penggwin', 'ˈpɛŋɡwɪn'),
      X('Turkey', '🦃', 'Gà tây', '칠면조', 'chilmyeonjo', 'ˈtɝki'),
    ] },
    { id: 'fantasy', en: 'Fairy Tales', vi: 'Thế giới cổ tích', ko: '동화 나라', icon: '🦄', color: '#E1BEE7', dark: '#6A1B9A', items: [
      X('Dragon', '🐉', 'Con rồng', '용', 'yong', 'ˈdræɡən'),
      X('Unicorn', '🦄', 'Kỳ lân', '유니콘', 'yunikon', 'ˈjunəˌkɔrn'),
      X('Dinosaur', '🦖', 'Khủng long', '공룡', 'gongnyong', 'ˈdaɪnəˌsɔr'),
      X('Mermaid', '🧜‍♀️', 'Nàng tiên cá', '인어', 'ineo', 'ˈmɝˌmeɪd'),
      X('Fairy', '🧚', 'Cô tiên', '요정', 'yojeong', 'ˈfɛri'),
      X('Wizard', '🧙', 'Phù thuỷ', '마법사', 'mabeopsa', 'ˈwɪzərd'),
      X('Princess', '👸', 'Công chúa', '공주', 'gongju', 'ˈprɪnsɛs'),
      X('Prince', '🤴', 'Hoàng tử', '왕자', 'wangja', 'prɪns'),
      X('Ghost', '👻', 'Con ma', '유령', 'yuryeong', 'ɡoʊst'),
      X('Superhero', '🦸', 'Siêu anh hùng', '슈퍼히어로', 'syupeohieoro', 'ˈsupərˌhɪroʊ'),
      X('Monster', '👾', 'Quái vật', '괴물', 'goemul', 'ˈmɑnstər'),
      X('Treasure', '💎', 'Kho báu', '보물', 'bomul', 'ˈtrɛʒər'),
    ] },
  ];

  // IPA cho các từ có sẵn chưa có phiên âm
  Object.assign(IPA, {
    Bird: 'bɝd', Horse: 'hɔrs', Sheep: 'ʃip', Goat: 'ɡoʊt', Bear: 'bɛr', Panda: 'ˈpændə', Kangaroo: 'ˌkæŋɡəˈru',
    Hippo: 'ˈhɪpoʊ', Crocodile: 'ˈkrɑkəˌdaɪl', Snake: 'sneɪk', Shrimp: 'ʃrɪmp', Squid: 'skwɪd', Shell: 'ʃɛl',
    Penguin: 'ˈpɛŋɡwɪn', Caterpillar: 'ˈkætərˌpɪlər', Mosquito: 'məˈskitoʊ', Cricket: 'ˈkrɪkɪt',
    Taxi: 'ˈtæksi', 'Fire truck': 'ˈfaɪər ˌtrʌk', Ambulance: 'ˈæmbjələns', 'Police car': 'pəˈlis ˌkɑr',
    Plane: 'pleɪn', Avocado: 'ˌævəˈkɑdoʊ', Child: 'tʃaɪld', Uncle: 'ˈʌŋkəl', Head: 'hɛd', Hair: 'hɛr', Helicopter: 'ˈhɛlɪˌkɑptər', Boat: 'boʊt', Ship: 'ʃɪp',
    'Concrete truck': 'ˈkɑnkrit ˌtrʌk', Forklift: 'ˈfɔrkˌlɪft', Worker: 'ˈwɝkər', 'Tower crane': 'ˈtaʊər ˌkreɪn',
    Strawberry: 'ˈstrɔˌbɛri', Pineapple: 'ˈpaɪˌnæpəl', Mango: 'ˈmæŋɡoʊ', Cherry: 'ˈtʃɛri', Lemon: 'ˈlɛmən',
    Pear: 'pɛr', Peach: 'pitʃ', Onion: 'ˈʌnjən', Garlic: 'ˈɡɑrlɪk', Mushroom: 'ˈmʌʃˌrum', Eggplant: 'ˈɛɡˌplænt',
    Chili: 'ˈtʃɪli', Peanut: 'ˈpiˌnʌt', Candy: 'ˈkændi', Pizza: 'ˈpitsə',
    Face: 'feɪs', Hand: 'hænd', Arm: 'ɑrm', Leg: 'lɛɡ', Foot: 'fʊt', Tooth: 'tuθ', Tongue: 'tʌŋ',
    Brother: 'ˈbrʌðər', Sister: 'ˈsɪstər', Grandma: 'ˈɡrænˌmɑ', Grandpa: 'ˈɡrænˌpɑ', Family: 'ˈfæməli',
    Scared: 'skɛrd', Surprised: 'sərˈpraɪzd', Sick: 'sɪk', Silly: 'ˈsɪli', Excited: 'ɪkˈsaɪtɪd', Shy: 'ʃaɪ',
    'Ride a bike': 'ˈraɪd ə ˈbaɪk', Read: 'rid', Write: 'raɪt', Climb: 'klaɪm', Eat: 'it', Sleep: 'slip',
    Shorts: 'ʃɔrts', Dress: 'drɛs', Jacket: 'ˈdʒækɪt', Boots: 'buts', Scarf: 'skɑrf', Gloves: 'ɡlʌvz', Glasses: 'ˈɡlæsɪz',
    Sofa: 'ˈsoʊfə', Clock: 'klɑk', Key: 'ki', Bathtub: 'ˈbæθˌtʌb', Cup: 'kʌp', Spoon: 'spun',
    Robot: 'ˈroʊˌbɑt', 'Toy car': 'ˈtɔɪ ˌkɑr', Puzzle: 'ˈpʌzəl', Dice: 'daɪs',
    Pen: 'pɛn', Notebook: 'ˈnoʊtˌbʊk', Paint: 'peɪnt', Computer: 'kəmˈpjutər',
    Pilot: 'ˈpaɪlət', Singer: 'ˈsɪŋər', Artist: 'ˈɑrtɪst', Scientist: 'ˈsaɪəntɪst', Astronaut: 'ˈæstrəˌnɔt',
    Saxophone: 'ˈsæksəˌfoʊn', Bell: 'bɛl', Microphone: 'ˈmaɪkrəˌfoʊn', Song: 'sɔŋ',
    Snowy: 'ˈsnoʊi', Stormy: 'ˈstɔrmi', Rainbow: 'ˈreɪnˌboʊ', Foggy: 'ˈfɑɡi',
    Brown: 'braʊn', Rectangle: 'ˈrɛkˌtæŋɡəl', Oval: 'ˈoʊvəl', Diamond: 'ˈdaɪmənd',
  });

  // Gộp từ mới vào dữ liệu
  const topicById = (id) => TOPICS.find((t) => t.id === id);
  const register = (it) => { if (it.ipa && !IPA[it.word]) IPA[it.word] = it.ipa; };
  Object.entries(ADD).forEach(([id, items]) => {
    const tp = topicById(id);
    items.forEach((it) => { register(it); tp.items.push(it); });
  });
  ADD_COLORS.forEach((it) => { register(it); topicById('colors').items.push(it); });
  NEW_TOPICS.forEach((tp) => {
    tp.items.forEach(register);
    tp.find = 'Find the {x}!';
    tp.pop = 'Pop the {x}!';
    tp.match = 'Match the picture and the word!';
    TOPICS.push(tp);
  });
  // Nhóm trên trang chủ
  TOPIC_GROUPS.find((g) => g.ids.includes('zoo')).ids.push('birds');
  TOPIC_GROUPS.push({ en: 'Explore the World', vi: 'Khám phá thế giới', icon: '🧭', ids: ['nature', 'space', 'places', 'time', 'sports', 'party', 'fantasy'] });
})();
