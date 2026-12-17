/*
 * 🎓 BÀI HỌC THEO ĐỘ TUỔI (2–6 tuổi) – tài liệu để bố mẹ / cô giáo dạy cho bé.
 * Mỗi bài: trang bìa (mục tiêu + các bước dạy) → mỗi từ một trang (hình, ảnh thật, IPA, gợi ý dạy)
 *          → mẫu câu → ôn tập → giờ chơi (trò chơi, video của chủ đề).
 * Muốn thêm bài: chép một khối trong LESSONS. "words" phải là từ có trong chủ đề "topic" (js/data.js).
 * Phiên âm IPA theo giọng Mỹ (General American).
 */

const IPA = {
  // Gia đình, chào hỏi
  Mother: 'ˈmʌðər', Father: 'ˈfɑðər', Baby: 'ˈbeɪbi',
  // Con vật
  Dog: 'dɔɡ', Cat: 'kæt', Duck: 'dʌk', Cow: 'kaʊ', Pig: 'pɪɡ',
  Lion: 'ˈlaɪən', Tiger: 'ˈtaɪɡər', Elephant: 'ˈɛləfənt', Monkey: 'ˈmʌŋki', Giraffe: 'dʒəˈræf', Zebra: 'ˈzibrə',
  Fish: 'fɪʃ', Whale: 'weɪl', Dolphin: 'ˈdɑlfɪn', Shark: 'ʃɑrk', Octopus: 'ˈɑktəpʊs', Crab: 'kræb', Turtle: 'ˈtɝtəl',
  Butterfly: 'ˈbʌtərˌflaɪ', Bee: 'bi', Ant: 'ænt', Ladybug: 'ˈleɪdiˌbʌɡ', Spider: 'ˈspaɪdər', Snail: 'sneɪl',
  // Màu, số, hình
  Red: 'rɛd', Yellow: 'ˈjɛloʊ', Blue: 'blu', Green: 'ɡrin', Orange: 'ˈɔrɪndʒ', Pink: 'pɪŋk',
  Purple: 'ˈpɝpəl', White: 'waɪt', Black: 'blæk',
  One: 'wʌn', Two: 'tu', Three: 'θri', Four: 'fɔr', Five: 'faɪv',
  Six: 'sɪks', Seven: 'ˈsɛvən', Eight: 'eɪt', Nine: 'naɪn', Ten: 'tɛn',
  Circle: 'ˈsɝkəl', Square: 'skwɛr', Triangle: 'ˈtraɪˌæŋɡəl', Star: 'stɑr', Heart: 'hɑrt',
  // Cơ thể, cảm xúc, hành động, thời tiết
  Eyes: 'aɪz', Nose: 'noʊz', Mouth: 'maʊθ', Ear: 'ɪr',
  Happy: 'ˈhæpi', Sad: 'sæd', Angry: 'ˈæŋɡri', Sleepy: 'ˈslipi',
  Run: 'rʌn', Walk: 'wɔk', Swim: 'swɪm', Dance: 'dæns', Clap: 'klæp', Wave: 'weɪv',
  Sunny: 'ˈsʌni', Rainy: 'ˈreɪni', Cloudy: 'ˈklaʊdi', Windy: 'ˈwɪndi', Hot: 'hɑt', Cold: 'koʊld',
  // Đồ ăn, trái cây, rau
  Milk: 'mɪlk', Water: 'ˈwɔtər', Cake: 'keɪk', Cookie: 'ˈkʊki',
  Apple: 'ˈæpəl', Banana: 'bəˈnænə', Grapes: 'ɡreɪps', Watermelon: 'ˈwɔtərˌmɛlən',
  Carrot: 'ˈkɛrət', Corn: 'kɔrn', Tomato: 'təˈmeɪtoʊ', Potato: 'pəˈteɪtoʊ', Broccoli: 'ˈbrɑkəli', Cucumber: 'ˈkjuˌkʌmbər',
  Rice: 'raɪs', Bread: 'brɛd', Noodles: 'ˈnudəlz', Egg: 'ɛɡ', Chicken: 'ˈtʃɪkɪn', Soup: 'sup',
  // Đồ chơi, quần áo, xe cộ
  Ball: 'bɔl', 'Teddy bear': 'ˈtɛdi ˌbɛr', Balloon: 'bəˈlun', Blocks: 'blɑks',
  'T-shirt': 'ˈti ˌʃɝt', Pants: 'pænts', Shoes: 'ʃuz', Socks: 'sɑks', Cap: 'kæp',
  Car: 'kɑr', Bus: 'bʌs', Bicycle: 'ˈbaɪsɪkəl', Motorbike: 'ˈmoʊtərˌbaɪk', Truck: 'trʌk', Train: 'treɪn',
  Excavator: 'ˈɛkskəˌveɪtər', Bulldozer: 'ˈbʊlˌdoʊzər', 'Dump truck': 'ˈdʌmp ˌtrʌk', Crane: 'kreɪn',
  Roller: 'ˈroʊlər',
  // Nhà, trường, nghề, âm nhạc
  House: 'haʊs', Door: 'dɔr', Bed: 'bɛd', Chair: 'tʃɛr', TV: 'ˌtiˈvi', Light: 'laɪt',
  Book: 'bʊk', Pencil: 'ˈpɛnsəl', Crayon: 'ˈkreɪɑn', Ruler: 'ˈrulər', Scissors: 'ˈsɪzərz', Bag: 'bæɡ',
  Doctor: 'ˈdɑktər', Teacher: 'ˈtitʃər', Farmer: 'ˈfɑrmər', Cook: 'kʊk', 'Police officer': 'pəˈlis ˌɔfɪsər', Firefighter: 'ˈfaɪərˌfaɪtər',
  Piano: 'piˈænoʊ', Guitar: 'ɡɪˈtɑr', Drum: 'drʌm', Violin: 'ˌvaɪəˈlɪn', Trumpet: 'ˈtrʌmpɪt',
  // Từ trong bảng chữ cái
  Hat: 'hæt', 'Ice cream': 'ˈaɪs ˌkrim', Juice: 'dʒus', Kite: 'kaɪt', Moon: 'mun', Queen: 'kwin',
  Rabbit: 'ˈræbɪt', Sun: 'sʌn', Tree: 'tri', Umbrella: 'ʌmˈbrɛlə', Van: 'væn', Watch: 'wɑtʃ', Box: 'bɑks', 'Yo-yo': 'ˈjoʊˌjoʊ',
};

// Chữ cái: [tên chữ, âm chính] theo IPA
const LETTER_IPA = {
  A: ['eɪ', 'æ'], B: ['bi', 'b'], C: ['si', 'k'], D: ['di', 'd'], E: ['i', 'ɛ'], F: ['ɛf', 'f'], G: ['dʒi', 'ɡ'],
  H: ['eɪtʃ', 'h'], I: ['aɪ', 'aɪ'], J: ['dʒeɪ', 'dʒ'], K: ['keɪ', 'k'], L: ['ɛl', 'l'], M: ['ɛm', 'm'],
  N: ['ɛn', 'n'], O: ['oʊ', 'ɑ'], P: ['pi', 'p'], Q: ['kju', 'kw'], R: ['ɑr', 'r'], S: ['ɛs', 's'], T: ['ti', 't'],
  U: ['ju', 'ʌ'], V: ['vi', 'v'], W: ['ˈdʌbəl ju', 'w'], X: ['ɛks', 'ks'], Y: ['waɪ', 'j'], Z: ['zi', 'z'],
};

const AGE_GROUPS = [
  { age: 2, en: 'Little Ears', vi: 'Đôi tai bé xinh', color: '#FFB4A2', icon: '👶' },
  { age: 3, en: 'Little Talkers', vi: 'Bé tập nói', color: '#FFD97A', icon: '🧒' },
  { age: 4, en: 'Busy Learners', vi: 'Bé chăm học', color: '#A8E6A1', icon: '🎒' },
  { age: 5, en: 'Word Explorers', vi: 'Bé khám phá chữ', color: '#B9DFFF', icon: '🔎' },
  { age: 6, en: 'Ready for School', vi: 'Sẵn sàng vào lớp 1', color: '#D7CCFF', icon: '🏫' },
];

/*
 * kind: kiểu gợi ý dạy cho từng từ (xem TEACH_TIPS)
 * phrases: mẫu câu [tiếng Anh, IPA, nghĩa]
 * practice: hoạt động luyện tập trong lớp [EN, VI]
 */
const LESSONS = [
  // ---------- 2 tuổi ----------
  { id: '2-1', age: 2, title: 'Hello, Family!', vi: 'Xin chào, gia đình!', topic: 'family', kind: 'point',
    words: ['Mother', 'Father', 'Baby'],
    phrases: [['Hello!', 'həˈloʊ', 'Xin chào!'], ['Bye-bye!', 'ˌbaɪˈbaɪ', 'Tạm biệt!'], ['I love you, Mom!', 'aɪ ˈlʌv ju mɑm', 'Con yêu mẹ!']],
    practice: ['Wave and say “Hello!” to each family member at home.', 'Vẫy tay và nói “Hello!” với từng người trong nhà.'] },
  { id: '2-2', age: 2, title: 'Animal Friends', vi: 'Bạn động vật', topic: 'animals', kind: 'point',
    words: ['Dog', 'Cat', 'Duck', 'Cow', 'Pig'],
    phrases: [['It\'s a dog!', 'ɪts ə dɔɡ', 'Đó là con chó!'], ['What is it?', 'wʌt ɪz ɪt', 'Đây là con gì?']],
    practice: ['You say an animal’s name, the child points to the right picture.', 'Bố mẹ nói tên con vật, bé chỉ đúng hình.'] },
  { id: '2-3', age: 2, title: 'My First Colors', vi: 'Những màu đầu tiên', topic: 'colors', kind: 'color',
    words: ['Red', 'Yellow', 'Blue'],
    phrases: [['It\'s red!', 'ɪts rɛd', 'Màu đỏ!'], ['What color?', 'wʌt ˈkʌlər', 'Màu gì?']],
    practice: ['Sort toys or blocks into red, yellow and blue piles.', 'Cùng bé chia đồ chơi thành 3 nhóm: đỏ, vàng, xanh dương.'] },
  { id: '2-4', age: 2, title: 'My Face', vi: 'Khuôn mặt của bé', topic: 'body', kind: 'body',
    words: ['Eyes', 'Nose', 'Mouth', 'Ear'],
    phrases: [['Touch your nose!', 'tʌtʃ jɔr noʊz', 'Chạm vào mũi nào!'], ['Where is your mouth?', 'wɛr ɪz jɔr maʊθ', 'Miệng của con đâu?']],
    practice: ['Play “Touch your …!” in front of a mirror.', 'Chơi “Touch your …!” trước gương.'] },
  { id: '2-5', age: 2, title: 'Yummy Snacks', vi: 'Đồ ăn ngon', topic: 'food', kind: 'point',
    words: ['Milk', 'Water', 'Cake', 'Cookie'],
    phrases: [['Yummy!', 'ˈjʌmi', 'Ngon quá!'], ['Milk, please.', 'mɪlk pliz', 'Cho con sữa ạ.']],
    practice: ['At snack time, the child asks in English: “Milk, please.”', 'Giờ ăn nhẹ, bé nói “Milk, please.” để xin đồ uống.'] },
  { id: '2-6', age: 2, title: 'Let\'s Play', vi: 'Chơi nào', topic: 'toys', kind: 'point',
    words: ['Ball', 'Teddy bear', 'Balloon', 'Blocks'],
    phrases: [['Let\'s play!', 'lɛts pleɪ', 'Chơi thôi!'], ['My ball!', 'maɪ bɔl', 'Bóng của con!']],
    practice: ['Hide a toy, then ask “Where is the ball?” and look together.', 'Giấu đồ chơi, hỏi “Where is the ball?” rồi cùng bé đi tìm.'] },

  // ---------- 3 tuổi ----------
  { id: '3-1', age: 3, title: 'Numbers 1 to 5', vi: 'Số từ 1 đến 5', topic: 'numbers', kind: 'count',
    words: ['One', 'Two', 'Three', 'Four', 'Five'],
    phrases: [['How many?', 'haʊ ˈmɛni', 'Có bao nhiêu?'], ['One, two, three!', 'wʌn tu θri', 'Một, hai, ba!']],
    practice: ['Count stairs, spoons or toys out loud in English.', 'Đếm bậc cầu thang, thìa hoặc đồ chơi bằng tiếng Anh.'] },
  { id: '3-2', age: 3, title: 'More Colors', vi: 'Thêm nhiều màu', topic: 'colors', kind: 'color',
    words: ['Green', 'Orange', 'Pink', 'Purple', 'White', 'Black'],
    phrases: [['What color is it?', 'wʌt ˈkʌlər ɪz ɪt', 'Nó màu gì?'], ['It\'s green.', 'ɪts ɡrin', 'Nó màu xanh lá.']],
    practice: ['Color a picture together and name each crayon.', 'Cùng tô màu một bức tranh, gọi tên từng màu bút.'] },
  { id: '3-3', age: 3, title: 'Fruits', vi: 'Trái cây', topic: 'fruits', kind: 'point',
    words: ['Apple', 'Banana', 'Orange', 'Grapes', 'Watermelon'],
    phrases: [['I like bananas.', 'aɪ laɪk bəˈnænəz', 'Con thích chuối.'], ['Do you like apples?', 'du ju laɪk ˈæpəlz', 'Con có thích táo không?']],
    practice: ['Show real fruit and play “Touch the banana!”', 'Đặt trái cây thật lên bàn, chơi “Touch the banana!”'] },
  { id: '3-4', age: 3, title: 'On the Road', vi: 'Xe trên đường', topic: 'vehicles', kind: 'point',
    words: ['Car', 'Bus', 'Bicycle', 'Motorbike', 'Truck', 'Train'],
    phrases: [['Beep, beep!', 'bip bip', 'Bíp bíp!'], ['The bus is big.', 'ðə bʌs ɪz bɪɡ', 'Xe buýt thì to.']],
    practice: ['Look out of the window and name the vehicles you see.', 'Nhìn ra đường, gọi tên các loại xe bé thấy.'] },
  { id: '3-5', age: 3, title: 'How Do I Feel?', vi: 'Bé thấy thế nào?', topic: 'feelings', kind: 'feeling',
    words: ['Happy', 'Sad', 'Angry', 'Sleepy'],
    phrases: [['I am happy.', 'aɪ æm ˈhæpi', 'Con thấy vui.'], ['Are you sad?', 'ɑr ju sæd', 'Con buồn à?']],
    practice: ['Make a face; the child guesses the feeling in English.', 'Bố mẹ làm nét mặt, bé đoán cảm xúc bằng tiếng Anh.'] },
  { id: '3-6', age: 3, title: 'Getting Dressed', vi: 'Mặc quần áo', topic: 'clothes', kind: 'point',
    words: ['T-shirt', 'Pants', 'Shoes', 'Socks', 'Cap'],
    phrases: [['Put on your shoes.', 'pʊt ɑn jɔr ʃuz', 'Đi giày vào nào.'], ['My T-shirt is red.', 'maɪ ˈti ˌʃɝt ɪz rɛd', 'Áo phông của con màu đỏ.']],
    practice: ['Name each piece of clothing while getting dressed in the morning.', 'Buổi sáng mặc đồ, gọi tên từng món bằng tiếng Anh.'] },

  // ---------- 4 tuổi ----------
  { id: '4-1', age: 4, title: 'Numbers 6 to 10', vi: 'Số từ 6 đến 10', topic: 'numbers', kind: 'count',
    words: ['Six', 'Seven', 'Eight', 'Nine', 'Ten'],
    phrases: [['I have ten fingers.', 'aɪ hæv tɛn ˈfɪŋɡərz', 'Con có mười ngón tay.'], ['How many cars?', 'haʊ ˈmɛni kɑrz', 'Có bao nhiêu xe?']],
    practice: ['Jump and count from one to ten together.', 'Cùng bé vừa nhảy vừa đếm từ 1 đến 10.'] },
  { id: '4-2', age: 4, title: 'Shapes', vi: 'Hình khối', topic: 'shapes', kind: 'shape',
    words: ['Circle', 'Square', 'Triangle', 'Star', 'Heart'],
    phrases: [['It\'s a circle.', 'ɪts ə ˈsɝkəl', 'Đó là hình tròn.'], ['Draw a star!', 'drɔ ə stɑr', 'Vẽ ngôi sao nào!']],
    practice: ['Go on a shape hunt: a clock is a circle, a door is a rectangle…', 'Đi “săn hình”: đồng hồ là hình tròn, cửa sổ là hình vuông…'] },
  { id: '4-3', age: 4, title: 'At the Zoo', vi: 'Ở vườn thú', topic: 'zoo', kind: 'action',
    words: ['Lion', 'Tiger', 'Elephant', 'Monkey', 'Giraffe', 'Zebra'],
    phrases: [['I can see a monkey.', 'aɪ kæn si ə ˈmʌŋki', 'Con nhìn thấy một con khỉ.'], ['The elephant is big.', 'ði ˈɛləfənt ɪz bɪɡ', 'Con voi thì to.']],
    practice: ['Walk like each animal: stomp like an elephant, stretch tall like a giraffe.', 'Đi như con vật: dậm chân như voi, vươn cao như hươu.'] },
  { id: '4-4', age: 4, title: 'Diggers at Work', vi: 'Xe công trình', topic: 'construction', kind: 'point',
    words: ['Excavator', 'Bulldozer', 'Dump truck', 'Crane', 'Roller', 'Concrete truck'],
    phrases: [['The excavator digs.', 'ði ˈɛkskəˌveɪtər dɪɡz', 'Máy xúc đào đất.'], ['The crane lifts.', 'ðə kreɪn lɪfts', 'Cần cẩu nâng hàng.']],
    practice: ['Build with blocks: one child is the crane, one is the dump truck.', 'Xếp khối: một bạn làm cần cẩu, một bạn làm xe ben.'] },
  { id: '4-5', age: 4, title: 'Let\'s Move!', vi: 'Vận động nào!', topic: 'actions', kind: 'action',
    words: ['Run', 'Walk', 'Swim', 'Dance', 'Clap', 'Wave'],
    phrases: [['Let\'s run!', 'lɛts rʌn', 'Chạy nào!'], ['I can swim.', 'aɪ kæn swɪm', 'Con biết bơi.']],
    practice: ['Play “Simon says”: Simon says clap! Simon says dance!', 'Chơi “Simon says”: Simon says clap! Simon says dance!'] },
  { id: '4-6', age: 4, title: 'The Weather', vi: 'Thời tiết', topic: 'weather', kind: 'action',
    words: ['Sunny', 'Rainy', 'Cloudy', 'Windy', 'Hot', 'Cold'],
    phrases: [['How\'s the weather?', 'haʊz ðə ˈwɛðər', 'Thời tiết thế nào?'], ['It\'s sunny today.', 'ɪts ˈsʌni təˈdeɪ', 'Hôm nay trời nắng.']],
    practice: ['Every morning, look outside and say the weather together.', 'Mỗi sáng nhìn ra ngoài và cùng nói thời tiết hôm nay.'] },

  // ---------- 5 tuổi ----------
  { id: '5-1', age: 5, title: 'Letters A to F', vi: 'Chữ cái A đến F', topic: 'alphabet', kind: 'letter',
    words: ['Apple', 'Ball', 'Cat', 'Dog', 'Egg', 'Fish'],
    phrases: [['A. Apple.', 'eɪ ˈæpəl', 'A. Quả táo.'], ['B. Ball.', 'bi bɔl', 'B. Quả bóng.']],
    practice: ['Trace each letter in the air, then on paper (see ✏️ Trace).', 'Viết chữ trong không khí, rồi tô trên giấy (mục ✏️ Tô chữ).'] },
  { id: '5-2', age: 5, title: 'Letters G to M', vi: 'Chữ cái G đến M', topic: 'alphabet', kind: 'letter',
    words: ['Grapes', 'Hat', 'Ice cream', 'Juice', 'Kite', 'Lion', 'Moon'],
    phrases: [['G. Grapes.', 'dʒi ɡreɪps', 'G. Quả nho.'], ['What starts with M?', 'wʌt stɑrts wɪð ɛm', 'Từ nào bắt đầu bằng M?']],
    practice: ['Find things at home that start with each letter.', 'Tìm đồ vật trong nhà bắt đầu bằng từng chữ cái.'] },
  { id: '5-3', age: 5, title: 'Under the Sea', vi: 'Dưới đáy biển', topic: 'sea', kind: 'point',
    words: ['Fish', 'Whale', 'Dolphin', 'Shark', 'Octopus', 'Crab', 'Turtle'],
    phrases: [['I see a whale.', 'aɪ si ə weɪl', 'Con thấy một con cá voi.'], ['The crab is red.', 'ðə kræb ɪz rɛd', 'Con cua màu đỏ.']],
    practice: ['Draw a sea picture and label the animals with stickers.', 'Vẽ tranh biển và dán nhãn tên các con vật.'] },
  { id: '5-4', age: 5, title: 'Vegetables', vi: 'Rau củ', topic: 'vegetables', kind: 'point',
    words: ['Carrot', 'Corn', 'Tomato', 'Potato', 'Broccoli', 'Cucumber'],
    phrases: [['I eat carrots.', 'aɪ it ˈkɛrəts', 'Con ăn cà rốt.'], ['Tomatoes are red.', 'təˈmeɪtoʊz ɑr rɛd', 'Cà chua màu đỏ.']],
    practice: ['At the market or in the kitchen, name the vegetables in English.', 'Đi chợ hoặc vào bếp, gọi tên rau củ bằng tiếng Anh.'] },
  { id: '5-5', age: 5, title: 'My Home', vi: 'Ngôi nhà của bé', topic: 'home', kind: 'point',
    words: ['House', 'Door', 'Bed', 'Chair', 'TV', 'Light'],
    phrases: [['This is my bed.', 'ðɪs ɪz maɪ bɛd', 'Đây là giường của con.'], ['Open the door, please.', 'ˈoʊpən ðə dɔr pliz', 'Mở cửa giúp con nhé.']],
    practice: ['Stick paper labels with English words on things at home.', 'Dán nhãn giấy ghi tên tiếng Anh lên đồ vật trong nhà.'] },
  { id: '5-6', age: 5, title: 'At School', vi: 'Ở trường', topic: 'school', kind: 'point',
    words: ['Book', 'Pencil', 'Crayon', 'Ruler', 'Scissors', 'Bag'],
    phrases: [['I have a pencil.', 'aɪ hæv ə ˈpɛnsəl', 'Con có một cái bút chì.'], ['Pack your bag!', 'pæk jɔr bæɡ', 'Xếp cặp nào!']],
    practice: ['Pack the school bag together, naming each item.', 'Cùng bé xếp cặp, gọi tên từng đồ dùng.'] },

  // ---------- 6 tuổi ----------
  { id: '6-1', age: 6, title: 'Letters N to T', vi: 'Chữ cái N đến T', topic: 'alphabet', kind: 'letter',
    words: ['Nose', 'Orange', 'Pig', 'Queen', 'Rabbit', 'Sun', 'Tree'],
    phrases: [['N. Nose.', 'ɛn noʊz', 'N. Cái mũi.'], ['Can you spell “pig”?', 'kæn ju spɛl pɪɡ', 'Con đánh vần được “pig” không?']],
    practice: ['Spell short words with letter cards: P-I-G, S-U-N.', 'Ghép thẻ chữ thành từ ngắn: P-I-G, S-U-N.'] },
  { id: '6-2', age: 6, title: 'Letters U to Z', vi: 'Chữ cái U đến Z', topic: 'alphabet', kind: 'letter',
    words: ['Umbrella', 'Van', 'Watch', 'Box', 'Yo-yo', 'Zebra'],
    phrases: [['Z. Zebra.', 'zi ˈzibrə', 'Z. Ngựa vằn.'], ['I know my ABC!', 'aɪ noʊ maɪ ˌeɪ bi ˈsi', 'Con thuộc bảng chữ cái rồi!']],
    practice: ['Say the whole alphabet together, clapping on each letter.', 'Cùng đọc cả bảng chữ cái, vỗ tay mỗi chữ.'] },
  { id: '6-3', age: 6, title: 'Jobs', vi: 'Nghề nghiệp', topic: 'jobs', kind: 'action',
    words: ['Doctor', 'Teacher', 'Farmer', 'Cook', 'Police officer', 'Firefighter'],
    phrases: [['She is a doctor.', 'ʃi ɪz ə ˈdɑktər', 'Cô ấy là bác sĩ.'], ['I want to be a teacher.', 'aɪ wɑnt tə bi ə ˈtitʃər', 'Con muốn làm cô giáo.']],
    practice: ['Role-play: the child acts a job, others guess “Are you a cook?”', 'Đóng vai: bé diễn một nghề, cả nhà đoán “Are you a cook?”'] },
  { id: '6-4', age: 6, title: 'Little Bugs', vi: 'Côn trùng nhỏ', topic: 'bugs', kind: 'point',
    words: ['Butterfly', 'Bee', 'Ant', 'Ladybug', 'Snail'],
    phrases: [['The bee is small.', 'ðə bi ɪz smɔl', 'Con ong thì nhỏ.'], ['Look! A butterfly!', 'lʊk ə ˈbʌtərˌflaɪ', 'Nhìn kìa! Một con bướm!']],
    practice: ['Go outside and look for bugs; say what you find.', 'Ra vườn tìm côn trùng và nói tên bằng tiếng Anh.'] },
  { id: '6-5', age: 6, title: 'Music Time', vi: 'Giờ âm nhạc', topic: 'music', kind: 'action',
    words: ['Piano', 'Guitar', 'Drum', 'Violin', 'Trumpet'],
    phrases: [['I can play the drum.', 'aɪ kæn pleɪ ðə drʌm', 'Con biết chơi trống.'], ['Listen!', 'ˈlɪsən', 'Nghe này!']],
    practice: ['Pretend to play each instrument while saying its name.', 'Giả vờ chơi từng nhạc cụ và nói tên của nó.'] },
  { id: '6-6', age: 6, title: 'Meal Time', vi: 'Giờ ăn', topic: 'food', kind: 'point',
    words: ['Rice', 'Bread', 'Noodles', 'Egg', 'Chicken', 'Soup'],
    phrases: [['I\'m hungry!', 'aɪm ˈhʌŋɡri', 'Con đói rồi!'], ['Rice, please.', 'raɪs pliz', 'Cho con cơm ạ.']],
    practice: ['Talk about lunch: “What do you eat?” – “I eat rice and egg.”', 'Hỏi về bữa trưa: “What do you eat?” – “I eat rice and egg.”'] },
];

/* Gợi ý dạy cho từng từ theo kiểu bài. {w} = từ, {L} = chữ cái, {s} = âm (IPA) */
const TEACH_TIPS = {
  point: ['Point to the picture and say “{w}” slowly 3 times; the child repeats. Then point again and let the child say it alone.',
    'Chỉ vào hình, đọc chậm “{w}” 3 lần để bé nhắc lại. Sau đó chỉ lại và để bé tự nói.'],
  color: ['Say “{w}”. Then find something of this color in the room together and point to it.',
    'Đọc “{w}”, rồi cùng bé tìm một đồ vật có màu này trong phòng và chỉ vào nó.'],
  body: ['Say “{w}” and touch it on your own body; the child copies you and says the word.',
    'Đọc “{w}” và chạm vào bộ phận đó trên người mình; bé làm theo và nói lại.'],
  count: ['Point to each picture and count together. Hold up the same number of fingers: “{w}!”',
    'Chỉ vào từng hình và cùng đếm. Giơ số ngón tay tương ứng và nói: “{w}!”'],
  feeling: ['Say “{w}” and make that face together. Then make the face and let the child name it.',
    'Đọc “{w}” và cùng bé làm nét mặt đó. Sau đó bố mẹ làm nét mặt để bé gọi tên.'],
  action: ['Say “{w}” and act it out together with your body.',
    'Đọc “{w}” và cùng bé diễn tả bằng động tác.'],
  shape: ['Say “{w}” and draw the shape in the air with your finger.',
    'Đọc “{w}” và cùng bé vẽ hình đó trong không khí bằng ngón tay.'],
  letter: ['Say the letter name, then its sound, then the word: “{L} – /{s}/ – {w}”. Write the letter in the air.',
    'Đọc tên chữ cái, rồi âm của nó, rồi đến từ: “{L} – /{s}/ – {w}”. Cùng bé viết chữ trong không khí.'],
};

/* 4 bước dạy chung cho mọi bài (khoảng 15 phút) */
const LESSON_STEPS = [
  ['👋', 'Warm up (2 min): greet the child and look at the cover together.', 'Khởi động (2 phút): chào bé và cùng xem trang bìa.'],
  ['🗣️', 'Teach (5 min): one page per word – listen, repeat, point.', 'Dạy từ (5 phút): mỗi trang một từ – nghe, nhắc lại, chỉ vào hình.'],
  ['🤸', 'Practice (3 min): phrases and the activity in this lesson.', 'Luyện tập (3 phút): mẫu câu và hoạt động của bài.'],
  ['🎮', 'Play (5 min): finish with a video and games.', 'Chơi (5 phút): kết thúc bằng video và trò chơi.'],
];

/*
 * Khi học TIẾNG HÀN: mẫu câu tiếng Hàn [Hangul, phiên âm Latin] cho từng bài,
 * và 4 bài chữ cái (ABC) được thay bằng bài chữ Hangul.
 */
const LESSONS_KO = {
  '2-1': [['안녕하세요!', 'annyeonghaseyo'], ['안녕!', 'annyeong'], ['엄마, 사랑해요!', 'eomma, saranghaeyo']],
  '2-2': [['강아지예요!', 'gangajiyeyo'], ['이게 뭐예요?', 'ige mwoyeyo']],
  '2-3': [['빨간색이에요!', 'ppalgansaegieyo'], ['무슨 색이에요?', 'museun saegieyo']],
  '2-4': [['코를 만져요!', 'koreul manjyeoyo'], ['입은 어디 있어요?', 'ibeun eodi isseoyo']],
  '2-5': [['맛있어요!', 'masisseoyo'], ['우유 주세요.', 'uyu juseyo']],
  '2-6': [['같이 놀자!', 'gachi nolja'], ['내 공이야!', 'nae gongiya']],
  '3-1': [['몇 개예요?', 'myeot gaeyeyo'], ['하나, 둘, 셋!', 'hana, dul, set']],
  '3-2': [['무슨 색이에요?', 'museun saegieyo'], ['초록색이에요.', 'choroksaegieyo']],
  '3-3': [['바나나를 좋아해요.', 'bananareul joahaeyo'], ['사과 좋아해요?', 'sagwa joahaeyo']],
  '3-4': [['빵빵!', 'ppangppang'], ['버스는 커요.', 'beoseuneun keoyo']],
  '3-5': [['기뻐요.', 'gippeoyo'], ['슬퍼요?', 'seulpeoyo']],
  '3-6': [['신발을 신어요.', 'sinbareul sineoyo'], ['내 티셔츠는 빨간색이에요.', 'nae tisyeocheuneun ppalgansaegieyo']],
  '4-1': [['손가락이 열 개예요.', 'songaragi yeol gaeyeyo'], ['자동차가 몇 대예요?', 'jadongchaga myeot daeyeyo']],
  '4-2': [['동그라미예요.', 'donggeuramiyeyo'], ['별을 그려요!', 'byeoreul geuryeoyo']],
  '4-3': [['원숭이가 보여요.', 'wonsungiga boyeoyo'], ['코끼리는 커요.', 'kokkirineun keoyo']],
  '4-4': [['굴착기가 땅을 파요.', 'gulchakgiga ttangeul payo'], ['크레인이 들어 올려요.', 'keureini deureo ollyeoyo']],
  '4-5': [['달려요!', 'dallyeoyo'], ['수영할 수 있어요.', 'suyeonghal su isseoyo']],
  '4-6': [['날씨가 어때요?', 'nalssiga eottaeyo'], ['오늘은 맑아요.', 'oneureun malgayo']],
  '5-3': [['고래가 보여요.', 'goraega boyeoyo'], ['게는 빨개요.', 'geneun ppalgaeyo']],
  '5-4': [['당근을 먹어요.', 'danggeuneul meogeoyo'], ['토마토는 빨개요.', 'tomatoneun ppalgaeyo']],
  '5-5': [['이건 내 침대예요.', 'igeon nae chimdaeyeyo'], ['문 열어 주세요.', 'mun yeoreo juseyo']],
  '5-6': [['연필이 있어요.', 'yeonpiri isseoyo'], ['가방을 싸요!', 'gabangeul ssayo']],
  '6-3': [['의사 선생님이에요.', 'uisa seonsaengnimieyo'], ['선생님이 되고 싶어요.', 'seonsaengnimi doego sipeoyo']],
  '6-4': [['벌은 작아요.', 'beoreun jagayo'], ['봐! 나비야!', 'bwa! nabiya']],
  '6-5': [['드럼을 칠 수 있어요.', 'deureomeul chil su isseoyo'], ['들어 봐요!', 'deureo bwayo']],
  '6-6': [['배고파요!', 'baegopayo'], ['밥 주세요.', 'bap juseyo']],
};

const LESSONS_KO_HANGUL = {
  '5-1': { title: 'Hangul Consonants 1', vi: 'Phụ âm Hangul 1', words: ['가방', '나비', '다람쥐', '라면', '모자', '바나나', '사과'],
    phrases: [['기역, 가방!', 'giyeok, gabang'], ['니은, 나비!', 'nieun, nabi']],
    practice: ['Write each consonant in the air, then trace it (✏️ Trace).', 'Viết từng phụ âm trong không khí, rồi tô ở mục ✏️ Tô chữ.'] },
  '5-2': { title: 'Hangul Consonants 2', vi: 'Phụ âm Hangul 2', words: ['오리', '자동차', '치즈', '코끼리', '토끼', '포도', '하마'],
    phrases: [['이응, 오리!', 'ieung, ori'], ['히읗, 하마!', 'hieut, hama']],
    practice: ['Find things at home whose Korean name starts with each consonant.', 'Tìm đồ vật có tên tiếng Hàn bắt đầu bằng từng phụ âm.'] },
  '6-1': { title: 'Hangul Vowels 1', vi: 'Nguyên âm Hangul 1', words: ['아기', '야구', '어부', '여우', '오이'],
    phrases: [['아, 아기!', 'a, agi'], ['오, 오이!', 'o, oi']],
    practice: ['Make vowel shapes with your arms: ㅏ, ㅓ, ㅗ, ㅜ.', 'Dùng tay tạo hình nguyên âm: ㅏ, ㅓ, ㅗ, ㅜ.'] },
  '6-2': { title: 'Hangul Vowels 2', vi: 'Nguyên âm Hangul 2', words: ['요리', '우유', '유령', '그림', '기차'],
    phrases: [['우, 우유!', 'u, uyu'], ['이, 기차!', 'i, gicha']],
    practice: ['Put a consonant and a vowel together: ㄱ + ㅏ = 가.', 'Ghép phụ âm với nguyên âm: ㄱ + ㅏ = 가.'] },
};

/* Bài học theo ngôn ngữ đang học (tiếng Hàn: thay chữ cái bằng Hangul, mẫu câu tiếng Hàn) */
function lessonFor(lesson) {
  if (!learnKo()) return lesson;
  const hangul = LESSONS_KO_HANGUL[lesson.id];
  if (hangul) return { ...lesson, ...hangul, topic: 'hangul' };
  return { ...lesson, phrases: (LESSONS_KO[lesson.id] || []).map(([ko, rom], k) => [ko, rom, (lesson.phrases[k] || [])[2] || '']) };
}

/* Tìm từ của bài trong dữ liệu chủ đề */
function lessonItems(lesson) {
  const topic = TOPICS.find((t) => t.id === lesson.topic);
  return lesson.words.map((w) => topic.items.find((it) => it.word === w)).filter(Boolean);
}
