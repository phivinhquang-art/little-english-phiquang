/*
 * 💬 CÂU NÓI CƠ BẢN cho trẻ em, chia theo tình huống.
 * Mỗi câu: [emoji, tiếng Anh, IPA, tiếng Hàn, phiên âm Hàn, nghĩa tiếng Việt]
 */
const PHRASE_GROUPS = [
  { id: 'greet', icon: '👋', en: 'Greetings', vi: 'Chào hỏi', ko: '인사', color: '#FFE082', phrases: [
    ['👋', 'Hello!', 'həˈloʊ', '안녕하세요!', 'annyeonghaseyo', 'Xin chào!'],
    ['🌅', 'Good morning!', 'ɡʊd ˈmɔrnɪŋ', '좋은 아침이에요!', 'joeun achimieyo', 'Chào buổi sáng!'],
    ['🌙', 'Good night!', 'ɡʊd ˈnaɪt', '잘 자요!', 'jal jayo', 'Chúc ngủ ngon!'],
    ['🚪', 'Goodbye!', 'ɡʊdˈbaɪ', '안녕히 가세요!', 'annyeonghi gaseyo', 'Tạm biệt!'],
    ['🤗', 'See you tomorrow!', 'ˈsi ju təˈmɑroʊ', '내일 만나요!', 'naeil mannayo', 'Hẹn gặp lại ngày mai!'],
  ] },
  { id: 'polite', icon: '🙏', en: 'Magic Words', vi: 'Lời lễ phép', ko: '예쁜 말', color: '#F8BBD0', phrases: [
    ['🙏', 'Please.', 'pliz', '주세요.', 'juseyo', 'Làm ơn / Xin ạ.'],
    ['💝', 'Thank you!', 'ˈθæŋk ju', '고마워요!', 'gomawoyo', 'Cảm ơn!'],
    ['😊', 'You\'re welcome.', 'jʊr ˈwɛlkəm', '천만에요.', 'cheonmaneyo', 'Không có gì.'],
    ['😔', 'I\'m sorry.', 'aɪm ˈsɑri', '미안해요.', 'mianhaeyo', 'Con xin lỗi.'],
    ['🙋', 'Excuse me.', 'ɪkˈskjuz mi', '실례합니다.', 'sillyehamnida', 'Xin lỗi (cho con hỏi).'],
  ] },
  { id: 'needs', icon: '🍽️', en: 'I Need…', vi: 'Bé cần…', ko: '필요해요', color: '#FFCCBC', phrases: [
    ['😋', 'I\'m hungry.', 'aɪm ˈhʌŋɡri', '배고파요.', 'baegopayo', 'Con đói.'],
    ['🥤', 'I\'m thirsty.', 'aɪm ˈθɝsti', '목말라요.', 'mongmallayo', 'Con khát nước.'],
    ['😩', 'I\'m tired.', 'aɪm ˈtaɪərd', '피곤해요.', 'pigonhaeyo', 'Con mệt.'],
    ['🚽', 'I need the toilet.', 'aɪ ˈnid ðə ˈtɔɪlət', '화장실 가고 싶어요.', 'hwajangsil gago sipeoyo', 'Con muốn đi vệ sinh.'],
    ['🙌', 'Help me, please!', 'ˈhɛlp mi pliz', '도와주세요!', 'dowajuseyo', 'Giúp con với!'],
  ] },
  { id: 'me', icon: '🙋', en: 'About Me', vi: 'Giới thiệu bản thân', ko: '나를 소개해요', color: '#B3E5FC', phrases: [
    ['🙋', 'What\'s your name?', 'wʌts jɔr ˈneɪm', '이름이 뭐예요?', 'ireumi mwoyeyo', 'Con tên là gì?'],
    ['😊', 'My name is Minh.', 'maɪ ˈneɪm ɪz mɪn', '제 이름은 민이에요.', 'je ireumeun minieyo', 'Con tên là Minh.'],
    ['🎂', 'How old are you?', 'haʊ ˈoʊld ɑr ju', '몇 살이에요?', 'myeot sarieyo', 'Con mấy tuổi?'],
    ['✋', 'I\'m five.', 'aɪm ˈfaɪv', '다섯 살이에요.', 'daseot sarieyo', 'Con năm tuổi.'],
    ['🙂', 'How are you?', 'haʊ ˈɑr ju', '잘 지내요?', 'jal jinaeyo', 'Con có khoẻ không?'],
    ['👍', 'I\'m fine, thank you.', 'aɪm ˈfaɪn ˈθæŋk ju', '잘 지내요, 고마워요.', 'jal jinaeyo, gomawoyo', 'Con khoẻ, cảm ơn.'],
    ['❤️', 'I like it!', 'aɪ ˈlaɪk ɪt', '좋아요!', 'joayo', 'Con thích lắm!'],
  ] },
  { id: 'class', icon: '🏫', en: 'In Class', vi: 'Trong lớp học', ko: '교실에서', color: '#C8E6C9', phrases: [
    ['🪑', 'Sit down, please.', 'ˈsɪt ˈdaʊn pliz', '앉으세요.', 'anjeuseyo', 'Ngồi xuống nào.'],
    ['🧍', 'Stand up!', 'ˈstænd ˈʌp', '일어나세요!', 'ireonaseyo', 'Đứng lên nào!'],
    ['👂', 'Listen!', 'ˈlɪsən', '들어 보세요!', 'deureo boseyo', 'Nghe này!'],
    ['👀', 'Look!', 'lʊk', '보세요!', 'boseyo', 'Nhìn này!'],
    ['🤫', 'Be quiet, please.', 'bi ˈkwaɪət pliz', '조용히 해요.', 'joyonghi haeyo', 'Giữ trật tự nhé.'],
    ['✋', 'Raise your hand.', 'ˈreɪz jɔr ˈhænd', '손 드세요.', 'son deuseyo', 'Giơ tay lên.'],
    ['🚶', 'Line up!', 'ˈlaɪn ˈʌp', '줄 서요!', 'jul seoyo', 'Xếp hàng nào!'],
    ['❓', 'What is this?', 'ˈwʌt ɪz ˈðɪs', '이게 뭐예요?', 'ige mwoyeyo', 'Đây là cái gì?'],
  ] },
  { id: 'play', icon: '🎮', en: 'Play Time', vi: 'Giờ chơi', ko: '놀이 시간', color: '#D1C4E9', phrases: [
    ['⚽', 'Let\'s play!', 'lɛts ˈpleɪ', '같이 놀자!', 'gachi nolja', 'Cùng chơi nào!'],
    ['🙋', 'Can I play?', 'kæn aɪ ˈpleɪ', '나도 놀아도 돼?', 'nado norado dwae', 'Tớ chơi cùng được không?'],
    ['☝️', 'My turn!', 'maɪ ˈtɝn', '내 차례야!', 'nae charyeya', 'Đến lượt tớ!'],
    ['👉', 'Your turn!', 'jɔr ˈtɝn', '네 차례야!', 'ne charyeya', 'Đến lượt cậu!'],
    ['🤝', 'Let\'s share.', 'lɛts ˈʃɛr', '같이 나눠요.', 'gachi nanwoyo', 'Cùng chia sẻ nhé.'],
    ['🎉', 'Good job!', 'ɡʊd ˈdʒɑb', '잘했어!', 'jalhaesseo', 'Giỏi lắm!'],
  ] },
  { id: 'day', icon: '🌞', en: 'My Day', vi: 'Sinh hoạt hằng ngày', ko: '하루 생활', color: '#FFF59D', phrases: [
    ['⏰', 'Wake up!', 'ˈweɪk ˈʌp', '일어나!', 'ireona', 'Dậy thôi!'],
    ['🦷', 'Brush your teeth.', 'ˈbrʌʃ jɔr ˈtiθ', '이를 닦아요.', 'ireul dakkayo', 'Đánh răng nào.'],
    ['🧼', 'Wash your hands.', 'ˈwɑʃ jɔr ˈhændz', '손을 씻어요.', 'soneul ssiseoyo', 'Rửa tay nào.'],
    ['🍚', 'Time to eat!', 'ˈtaɪm tə ˈit', '밥 먹을 시간이에요!', 'bap meogeul siganieyo', 'Đến giờ ăn rồi!'],
    ['👟', 'Put on your shoes.', 'ˈpʊt ɑn jɔr ˈʃuz', '신발을 신어요.', 'sinbareul sineoyo', 'Đi giày vào nào.'],
    ['🛏️', 'Time for bed!', 'ˈtaɪm fɔr ˈbɛd', '잘 시간이에요!', 'jal siganieyo', 'Đến giờ đi ngủ!'],
  ] },
  { id: 'love', icon: '❤️', en: 'Love & Feelings', vi: 'Yêu thương', ko: '사랑해요', color: '#FFCDD2', phrases: [
    ['❤️', 'I love you!', 'aɪ ˈlʌv ju', '사랑해요!', 'saranghaeyo', 'Con yêu bố mẹ!'],
    ['🤗', 'Give me a hug!', 'ˈɡɪv mi ə ˈhʌɡ', '안아 주세요!', 'ana juseyo', 'Ôm con nào!'],
    ['😀', 'I\'m happy!', 'aɪm ˈhæpi', '기뻐요!', 'gippeoyo', 'Con vui quá!'],
    ['😢', 'I\'m sad.', 'aɪm ˈsæd', '슬퍼요.', 'seulpeoyo', 'Con buồn.'],
    ['🌟', 'You are my star!', 'ju ɑr maɪ ˈstɑr', '넌 나의 별이야!', 'neon naui byeoriya', 'Con là ngôi sao của mẹ!'],
  ] },
];
