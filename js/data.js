/*
 * DỮ LIỆU BÀI HỌC
 * Muốn thêm từ: thêm một dòng vào "items" của chủ đề.
 *   word  : từ tiếng Anh (hiển thị và được đọc to)
 *   vi    : nghĩa tiếng Việt
 *   emoji : hình minh hoạ
 *   art   : (thay cho emoji) tên hình vẽ sẵn trong js/art.js, ví dụ 'excavator'
 *   say   : (tuỳ chọn) câu đọc khi chạm vào thẻ, nếu khác "word"
 * Muốn thêm chủ đề: chép một khối { id: ..., items: [...] }, đổi nội dung,
 * rồi thêm id đó vào một nhóm trong TOPIC_GROUPS ở cuối file.
 *   find / pop : câu hỏi trong trò chơi, {x} sẽ được thay bằng từ cần tìm
 */

const NUM_WORDS = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const NUM_VI = ['Một', 'Hai', 'Ba', 'Bốn', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười'];
const NUM_EMOJI = ['🌞', '🐟', '🍎', '🐥', '🌸', '🚗', '🎈', '🍓', '🐞', '⭐'];

// [Chữ cái, từ chính, emoji, nghĩa, [từ ví dụ thêm cho video]]
const LETTERS = [
  ['A', 'Apple', '🍎', 'Quả táo', [['Ant', '🐜'], ['Avocado', '🥑']]],
  ['B', 'Ball', '🏀', 'Quả bóng', [['Bear', '🐻'], ['Banana', '🍌']]],
  ['C', 'Cat', '🐱', 'Con mèo', [['Car', '🚗'], ['Cake', '🎂']]],
  ['D', 'Dog', '🐶', 'Con chó', [['Duck', '🦆'], ['Drum', '🥁']]],
  ['E', 'Egg', '🥚', 'Quả trứng', [['Elephant', '🐘'], ['Eye', '👁️']]],
  ['F', 'Fish', '🐟', 'Con cá', [['Frog', '🐸'], ['Flower', '🌸']]],
  ['G', 'Grapes', '🍇', 'Quả nho', [['Goat', '🐐'], ['Gift', '🎁']]],
  ['H', 'Hat', '🎩', 'Cái mũ', [['Horse', '🐴'], ['House', '🏠']]],
  ['I', 'Ice cream', '🍦', 'Kem', [['Insect', '🐛'], ['Island', '🏝️']]],
  ['J', 'Juice', '🧃', 'Nước ép', [['Jacket', '🧥'], ['Jeep', '🚙']]],
  ['K', 'Kite', '🪁', 'Con diều', [['Key', '🔑'], ['King', '🤴']]],
  ['L', 'Lion', '🦁', 'Sư tử', [['Leaf', '🍃'], ['Lemon', '🍋']]],
  ['M', 'Moon', '🌙', 'Mặt trăng', [['Monkey', '🐵'], ['Milk', '🥛']]],
  ['N', 'Nose', '👃', 'Cái mũi', [['Nut', '🥜'], ['Night', '🌃']]],
  ['O', 'Orange', '🍊', 'Quả cam', [['Octopus', '🐙'], ['Owl', '🦉']]],
  ['P', 'Pig', '🐷', 'Con lợn', [['Pizza', '🍕'], ['Penguin', '🐧']]],
  ['Q', 'Queen', '👸', 'Nữ hoàng', [['Question', '❓'], ['Quiet', '🤫']]],
  ['R', 'Rabbit', '🐰', 'Con thỏ', [['Rainbow', '🌈'], ['Robot', '🤖']]],
  ['S', 'Sun', '☀️', 'Mặt trời', [['Snake', '🐍'], ['Star', '⭐']]],
  ['T', 'Tree', '🌳', 'Cái cây', [['Tiger', '🐯'], ['Train', '🚂']]],
  ['U', 'Umbrella', '☂️', 'Cái ô', [['Unicorn', '🦄'], ['UFO', '🛸']]],
  ['V', 'Van', '🚐', 'Xe tải nhỏ', [['Violin', '🎻'], ['Volcano', '🌋']]],
  ['W', 'Watch', '⌚', 'Đồng hồ', [['Whale', '🐳'], ['Water', '💧']]],
  ['X', 'Box', '📦', 'Cái hộp', [['Fox', '🦊'], ['Ox', '🐂']]],
  ['Y', 'Yo-yo', '🪀', 'Con quay yo-yo', [['Yellow', '🟡'], ['Yawn', '🥱']]],
  ['Z', 'Zebra', '🦓', 'Ngựa vằn', [['Zero', '0️⃣'], ['Zoo', '🦒']]],
];

// Viết gọn: E('Dog', '🐶', 'Con chó')
const E = (word, emoji, vi, say) => (say ? { word, emoji, vi, say } : { word, emoji, vi });
const A = (word, art, vi) => ({ word, art, vi });

const TOPICS = [
  /* ---------- Làm quen ---------- */
  {
    id: 'alphabet', en: 'ABC', vi: 'Bảng chữ cái', icon: '🔤', color: '#FFB4A2', dark: '#D94F3D',
    face: 'big', find: 'Find the letter {x}!', pop: 'Pop the letter {x}!',
    match: 'Match the letter and the picture!',
    items: LETTERS.map(([L, word, emoji, vi, more]) => ({
      big: L, small: L.toLowerCase(), word, emoji, vi,
      say: `${L}.|${word}.`,   // "|" = nghỉ 2 giây: "F" … "Fish"
      examples: [{ word, emoji }].concat(more.map(([w, e]) => ({ word: w, emoji: e }))),
    })),
  },
  {
    id: 'numbers', en: 'Numbers', vi: 'Số đếm', icon: '🔢', color: '#FFD97A', dark: '#B97800',
    face: 'big', find: 'Find number {x}!', pop: 'Pop number {x}!',
    match: 'Match the number and the picture!',
    items: NUM_WORDS.map((word, i) => ({
      big: String(i + 1), word, count: i + 1, emoji: NUM_EMOJI[i], vi: NUM_VI[i],
      // Đếm to từ 1 đến số đó: "One, two, three. Three!"
      say: i === 0 ? 'One!' : `${NUM_WORDS.slice(0, i + 1).join(', ')}. ${word}!`,
    })),
  },
  {
    id: 'colors', en: 'Colors', vi: 'Màu sắc', icon: '🎨', color: '#C7B8FF', dark: '#6A4FD1',
    find: 'Find {x}!', pop: 'Pop the {x} balloon!',
    items: [
      { word: 'Red', swatch: '#F44336', vi: 'Màu đỏ' },
      { word: 'Orange', swatch: '#FF9800', vi: 'Màu cam' },
      { word: 'Yellow', swatch: '#FFE135', vi: 'Màu vàng' },
      { word: 'Green', swatch: '#43B649', vi: 'Màu xanh lá' },
      { word: 'Blue', swatch: '#2196F3', vi: 'Màu xanh dương' },
      { word: 'Purple', swatch: '#9C27B0', vi: 'Màu tím' },
      { word: 'Pink', swatch: '#FF8FB8', vi: 'Màu hồng' },
      { word: 'Brown', swatch: '#8D5B3E', vi: 'Màu nâu' },
      { word: 'Black', swatch: '#222222', vi: 'Màu đen' },
      { word: 'White', swatch: '#FFFFFF', vi: 'Màu trắng' },
    ],
  },
  {
    id: 'shapes', en: 'Shapes', vi: 'Hình khối', icon: '🔺', color: '#FFE0B5', dark: '#D46A00',
    items: [
      { word: 'Circle', shape: 'circle', fill: '#FF6B6B', vi: 'Hình tròn' },
      { word: 'Square', shape: 'square', fill: '#4D96FF', vi: 'Hình vuông' },
      { word: 'Triangle', shape: 'triangle', fill: '#43B649', vi: 'Hình tam giác' },
      { word: 'Rectangle', shape: 'rectangle', fill: '#FFA62B', vi: 'Hình chữ nhật' },
      { word: 'Star', shape: 'star', fill: '#FFD43B', vi: 'Ngôi sao' },
      { word: 'Heart', shape: 'heart', fill: '#FF6FA5', vi: 'Trái tim' },
      { word: 'Oval', shape: 'oval', fill: '#B983FF', vi: 'Hình bầu dục' },
      { word: 'Diamond', shape: 'diamond', fill: '#20C4B5', vi: 'Hình thoi' },
    ],
  },

  /* ---------- Động vật ---------- */
  {
    id: 'animals', en: 'Pets & Farm', vi: 'Vật nuôi', icon: '🐶', color: '#A8E6A1', dark: '#2E8B57',
    items: [
      E('Dog', '🐶', 'Con chó'),
      E('Cat', '🐱', 'Con mèo'),
      E('Bird', '🐦', 'Con chim'),
      E('Fish', '🐟', 'Con cá'),
      E('Duck', '🦆', 'Con vịt'),
      E('Cow', '🐮', 'Con bò'),
      E('Pig', '🐷', 'Con lợn'),
      E('Horse', '🐴', 'Con ngựa'),
      E('Chicken', '🐔', 'Con gà'),
      E('Sheep', '🐑', 'Con cừu'),
      E('Goat', '🐐', 'Con dê'),
      E('Rabbit', '🐰', 'Con thỏ'),
    ],
  },
  {
    id: 'zoo', en: 'Zoo', vi: 'Vườn thú', icon: '🦁', color: '#FFD3A5', dark: '#C15F00',
    items: [
      E('Lion', '🦁', 'Sư tử'),
      E('Tiger', '🐯', 'Con hổ'),
      E('Elephant', '🐘', 'Con voi'),
      E('Monkey', '🐵', 'Con khỉ'),
      E('Giraffe', '🦒', 'Hươu cao cổ'),
      E('Zebra', '🦓', 'Ngựa vằn'),
      E('Bear', '🐻', 'Con gấu'),
      E('Panda', '🐼', 'Gấu trúc'),
      E('Kangaroo', '🦘', 'Chuột túi'),
      E('Hippo', '🦛', 'Hà mã'),
      E('Crocodile', '🐊', 'Cá sấu'),
      E('Snake', '🐍', 'Con rắn'),
    ],
  },
  {
    id: 'sea', en: 'Sea Animals', vi: 'Động vật biển', icon: '🐳', color: '#A6E3F5', dark: '#0077B6',
    items: [
      E('Fish', '🐠', 'Con cá'),
      E('Whale', '🐳', 'Cá voi'),
      E('Dolphin', '🐬', 'Cá heo'),
      E('Shark', '🦈', 'Cá mập'),
      E('Octopus', '🐙', 'Bạch tuộc'),
      E('Crab', '🦀', 'Con cua'),
      E('Turtle', '🐢', 'Con rùa'),
      E('Shrimp', '🦐', 'Con tôm'),
      E('Squid', '🦑', 'Con mực'),
      E('Shell', '🐚', 'Vỏ sò'),
      E('Penguin', '🐧', 'Chim cánh cụt'),
    ],
  },
  {
    id: 'bugs', en: 'Bugs', vi: 'Côn trùng', icon: '🐞', color: '#D4F0A0', dark: '#4C8A00',
    items: [
      E('Butterfly', '🦋', 'Con bướm'),
      E('Bee', '🐝', 'Con ong'),
      E('Ant', '🐜', 'Con kiến'),
      E('Ladybug', '🐞', 'Bọ rùa'),
      E('Spider', '🕷️', 'Con nhện'),
      E('Snail', '🐌', 'Ốc sên'),
      E('Caterpillar', '🐛', 'Con sâu'),
      E('Mosquito', '🦟', 'Con muỗi'),
      E('Cricket', '🦗', 'Con dế'),
    ],
  },

  /* ---------- Xe cộ ---------- */
  {
    id: 'vehicles', en: 'Vehicles', vi: 'Xe cộ', icon: '🚗', color: '#FFB3C7', dark: '#C9184A',
    items: [
      E('Car', '🚗', 'Ô tô'),
      E('Bus', '🚌', 'Xe buýt'),
      E('Bicycle', '🚲', 'Xe đạp'),
      E('Motorbike', '🛵', 'Xe máy'),
      E('Truck', '🚚', 'Xe tải'),
      E('Taxi', '🚕', 'Xe taxi'),
      E('Fire truck', '🚒', 'Xe cứu hoả'),
      E('Ambulance', '🚑', 'Xe cứu thương'),
      E('Police car', '🚓', 'Xe cảnh sát'),
      E('Train', '🚆', 'Tàu hoả'),
      E('Plane', '✈️', 'Máy bay'),
      E('Helicopter', '🚁', 'Trực thăng'),
      E('Boat', '⛵', 'Thuyền buồm'),
      E('Ship', '🚢', 'Tàu thuỷ'),
    ],
  },
  {
    id: 'construction', en: 'Diggers', vi: 'Xe công trình', icon: '🚜', color: '#FFE066', dark: '#B8860B',
    items: [
      A('Excavator', 'excavator', 'Máy xúc'),
      A('Bulldozer', 'bulldozer', 'Máy ủi'),
      A('Dump truck', 'dumptruck', 'Xe ben'),
      A('Concrete truck', 'mixer', 'Xe trộn bê tông'),
      A('Roller', 'roller', 'Xe lu'),
      A('Crane', 'crane', 'Xe cần cẩu'),
      E('Tower crane', '🏗️', 'Cần cẩu tháp'),
      A('Forklift', 'forklift', 'Xe nâng'),
      E('Worker', '👷', 'Công nhân'),
    ],
  },

  /* ---------- Đồ ăn ---------- */
  {
    id: 'fruits', en: 'Fruits', vi: 'Trái cây', icon: '🍓', color: '#FFC2D4', dark: '#D6336C',
    items: [
      E('Apple', '🍎', 'Quả táo'),
      E('Banana', '🍌', 'Quả chuối'),
      E('Orange', '🍊', 'Quả cam'),
      E('Grapes', '🍇', 'Quả nho'),
      E('Watermelon', '🍉', 'Dưa hấu'),
      E('Strawberry', '🍓', 'Dâu tây'),
      E('Pineapple', '🍍', 'Quả dứa'),
      E('Mango', '🥭', 'Quả xoài'),
      E('Cherry', '🍒', 'Quả anh đào'),
      E('Lemon', '🍋', 'Quả chanh vàng'),
      E('Pear', '🍐', 'Quả lê'),
      E('Peach', '🍑', 'Quả đào'),
    ],
  },
  {
    id: 'vegetables', en: 'Veggies', vi: 'Rau củ', icon: '🥕', color: '#B8EBB0', dark: '#2D7D32',
    items: [
      E('Carrot', '🥕', 'Cà rốt'),
      E('Corn', '🌽', 'Bắp ngô'),
      E('Tomato', '🍅', 'Cà chua'),
      E('Potato', '🥔', 'Khoai tây'),
      E('Broccoli', '🥦', 'Súp lơ xanh'),
      E('Cucumber', '🥒', 'Dưa chuột'),
      E('Onion', '🧅', 'Hành tây'),
      E('Garlic', '🧄', 'Củ tỏi'),
      E('Mushroom', '🍄', 'Cây nấm'),
      E('Eggplant', '🍆', 'Cà tím'),
      E('Chili', '🌶️', 'Quả ớt'),
      E('Peanut', '🥜', 'Hạt lạc'),
    ],
  },
  {
    id: 'food', en: 'Food', vi: 'Đồ ăn', icon: '🍚', color: '#FFDDB0', dark: '#B5651D',
    items: [
      E('Rice', '🍚', 'Cơm'),
      E('Bread', '🍞', 'Bánh mì'),
      E('Noodles', '🍜', 'Mì / phở'),
      E('Egg', '🍳', 'Trứng'),
      E('Chicken', '🍗', 'Thịt gà'),
      E('Soup', '🍲', 'Món canh'),
      E('Milk', '🥛', 'Sữa'),
      E('Water', '💧', 'Nước'),
      E('Juice', '🧃', 'Nước ép'),
      E('Cake', '🎂', 'Bánh kem'),
      E('Cookie', '🍪', 'Bánh quy'),
      E('Ice cream', '🍦', 'Kem'),
      E('Candy', '🍬', 'Kẹo'),
      E('Pizza', '🍕', 'Bánh pizza'),
    ],
  },

  /* ---------- Bé và thế giới quanh bé ---------- */
  {
    id: 'body', en: 'My Body', vi: 'Cơ thể', icon: '🖐️', color: '#B9DFFF', dark: '#1C6DD0',
    items: [
      E('Head', '👦', 'Cái đầu'),
      E('Hair', '💇', 'Tóc'),
      E('Eyes', '👀', 'Đôi mắt'),
      E('Ear', '👂', 'Cái tai'),
      E('Nose', '👃', 'Cái mũi'),
      E('Mouth', '👄', 'Cái miệng'),
      E('Face', '🙂', 'Khuôn mặt'),
      E('Hand', '✋', 'Bàn tay'),
      E('Arm', '💪', 'Cánh tay'),
      E('Leg', '🦵', 'Cái chân'),
      E('Foot', '🦶', 'Bàn chân'),
      E('Tooth', '🦷', 'Cái răng'),
      E('Tongue', '👅', 'Cái lưỡi'),
    ],
  },
  {
    id: 'family', en: 'Family', vi: 'Gia đình', icon: '👨‍👩‍👧', color: '#E3C6FF', dark: '#7B3FC4',
    find: 'Where is {x}?', pop: 'Pop {x}!',
    items: [
      E('Mother', '👩', 'Mẹ'),
      E('Father', '👨', 'Bố'),
      E('Child', '🧒', 'Trẻ em / con'),
      E('Baby', '👶', 'Em bé'),
      E('Brother', '👦', 'Anh / em trai'),
      E('Sister', '👧', 'Chị / em gái'),
      E('Grandma', '👵', 'Bà'),
      E('Grandpa', '👴', 'Ông'),
      E('Uncle', '🧔', 'Bác / chú'),
      E('Family', '👨‍👩‍👧‍👦', 'Gia đình'),
    ],
  },
  {
    id: 'feelings', en: 'Feelings', vi: 'Cảm xúc', icon: '😀', color: '#FFF0A0', dark: '#C99700',
    find: 'Who is {x}?', pop: 'Pop {x}!',
    items: [
      E('Happy', '😀', 'Vui vẻ'),
      E('Sad', '😢', 'Buồn'),
      E('Angry', '😠', 'Tức giận'),
      E('Scared', '😨', 'Sợ hãi'),
      E('Surprised', '😲', 'Ngạc nhiên'),
      E('Sleepy', '😴', 'Buồn ngủ'),
      E('Sick', '🤒', 'Bị ốm'),
      E('Silly', '🤪', 'Tinh nghịch'),
      E('Excited', '🤩', 'Háo hức'),
      E('Shy', '😊', 'Ngại ngùng'),
    ],
  },
  {
    id: 'actions', en: 'Actions', vi: 'Hành động', icon: '🏃', color: '#C5F0E8', dark: '#00897B',
    find: 'Who can {x}?', pop: 'Pop: {x}!',
    items: [
      E('Run', '🏃', 'Chạy'),
      E('Walk', '🚶', 'Đi bộ'),
      E('Swim', '🏊', 'Bơi'),
      E('Dance', '💃', 'Nhảy múa'),
      E('Clap', '👏', 'Vỗ tay'),
      E('Wave', '👋', 'Vẫy tay'),
      E('Ride a bike', '🚴', 'Đạp xe'),
      E('Read', '📖', 'Đọc sách'),
      E('Write', '✍️', 'Viết'),
      E('Climb', '🧗', 'Leo trèo'),
      E('Eat', '😋', 'Ăn'),
      E('Sleep', '😴', 'Ngủ'),
    ],
  },
  {
    id: 'clothes', en: 'Clothes', vi: 'Quần áo', icon: '👕', color: '#FFC9E5', dark: '#C2185B',
    items: [
      E('T-shirt', '👕', 'Áo phông'),
      E('Pants', '👖', 'Quần dài'),
      E('Shorts', '🩳', 'Quần đùi'),
      E('Dress', '👗', 'Váy'),
      E('Jacket', '🧥', 'Áo khoác'),
      E('Socks', '🧦', 'Đôi tất'),
      E('Shoes', '👟', 'Đôi giày'),
      E('Boots', '👢', 'Đôi ủng'),
      E('Cap', '🧢', 'Mũ lưỡi trai'),
      E('Scarf', '🧣', 'Khăn quàng'),
      E('Gloves', '🧤', 'Găng tay'),
      E('Glasses', '👓', 'Kính'),
    ],
  },
  {
    id: 'home', en: 'My Home', vi: 'Nhà của bé', icon: '🏠', color: '#D7CCFF', dark: '#5E35B1',
    items: [
      E('House', '🏠', 'Ngôi nhà'),
      E('Door', '🚪', 'Cửa ra vào'),
      E('Bed', '🛏️', 'Cái giường'),
      E('Chair', '🪑', 'Cái ghế'),
      E('Sofa', '🛋️', 'Ghế sofa'),
      E('TV', '📺', 'Ti vi'),
      E('Light', '💡', 'Bóng đèn'),
      E('Clock', '⏰', 'Đồng hồ'),
      E('Key', '🔑', 'Chìa khoá'),
      E('Bathtub', '🛁', 'Bồn tắm'),
      E('Cup', '☕', 'Cái cốc'),
      E('Spoon', '🥄', 'Cái thìa'),
    ],
  },
  {
    id: 'toys', en: 'Toys', vi: 'Đồ chơi', icon: '🧸', color: '#FFCFB8', dark: '#D84315',
    items: [
      E('Ball', '⚽', 'Quả bóng'),
      E('Teddy bear', '🧸', 'Gấu bông'),
      E('Kite', '🪁', 'Con diều'),
      E('Balloon', '🎈', 'Bóng bay'),
      E('Blocks', '🧱', 'Khối xếp hình'),
      E('Robot', '🤖', 'Rô bốt'),
      E('Yo-yo', '🪀', 'Con quay yo-yo'),
      E('Toy car', '🏎️', 'Xe đồ chơi'),
      E('Puzzle', '🧩', 'Tranh ghép'),
      E('Dice', '🎲', 'Xúc xắc'),
      E('Drum', '🥁', 'Cái trống'),
    ],
  },
  {
    id: 'school', en: 'School', vi: 'Trường học', icon: '🎒', color: '#B3E5FC', dark: '#0277BD',
    items: [
      E('Book', '📚', 'Quyển sách'),
      E('Pencil', '✏️', 'Bút chì'),
      E('Pen', '🖊️', 'Bút bi'),
      E('Crayon', '🖍️', 'Bút sáp màu'),
      E('Ruler', '📏', 'Thước kẻ'),
      E('Scissors', '✂️', 'Cái kéo'),
      E('Bag', '🎒', 'Cặp sách'),
      E('Notebook', '📓', 'Quyển vở'),
      E('Paint', '🎨', 'Màu vẽ'),
      E('Computer', '💻', 'Máy tính'),
    ],
  },
  {
    id: 'jobs', en: 'Jobs', vi: 'Nghề nghiệp', icon: '👩‍⚕️', color: '#C8E6C9', dark: '#388E3C',
    items: [
      E('Doctor', '👩‍⚕️', 'Bác sĩ'),
      E('Teacher', '👩‍🏫', 'Giáo viên'),
      E('Farmer', '👨‍🌾', 'Nông dân'),
      E('Cook', '👨‍🍳', 'Đầu bếp'),
      E('Police officer', '👮', 'Cảnh sát'),
      E('Firefighter', '👨‍🚒', 'Lính cứu hoả'),
      E('Worker', '👷', 'Công nhân'),
      E('Pilot', '👨‍✈️', 'Phi công'),
      E('Singer', '👩‍🎤', 'Ca sĩ'),
      E('Artist', '👩‍🎨', 'Hoạ sĩ'),
      E('Scientist', '👩‍🔬', 'Nhà khoa học'),
      E('Astronaut', '👨‍🚀', 'Phi hành gia'),
    ],
  },
  {
    id: 'music', en: 'Music', vi: 'Âm nhạc', icon: '🎸', color: '#F8BBD0', dark: '#AD1457',
    items: [
      E('Piano', '🎹', 'Đàn piano'),
      E('Guitar', '🎸', 'Đàn ghi-ta'),
      E('Drum', '🥁', 'Cái trống'),
      E('Violin', '🎻', 'Đàn vi-ô-lông'),
      E('Trumpet', '🎺', 'Kèn trumpet'),
      E('Saxophone', '🎷', 'Kèn saxophone'),
      E('Bell', '🔔', 'Cái chuông'),
      E('Microphone', '🎤', 'Micro'),
      E('Song', '🎵', 'Bài hát'),
    ],
  },
  {
    id: 'weather', en: 'Weather', vi: 'Thời tiết', icon: '🌦️', color: '#BBDEFB', dark: '#1565C0',
    find: 'Which one is {x}?', pop: 'Pop {x}!',
    items: [
      E('Sunny', '☀️', 'Trời nắng'),
      E('Cloudy', '☁️', 'Nhiều mây'),
      E('Rainy', '🌧️', 'Trời mưa'),
      E('Windy', '🌬️', 'Có gió'),
      E('Snowy', '❄️', 'Có tuyết'),
      E('Stormy', '⛈️', 'Có bão'),
      E('Rainbow', '🌈', 'Cầu vồng'),
      E('Hot', '🥵', 'Nóng'),
      E('Cold', '🥶', 'Lạnh'),
      E('Foggy', '🌫️', 'Sương mù'),
    ],
  },
];

// Câu hỏi mặc định cho trò chơi nếu chủ đề không tự đặt
TOPICS.forEach((t) => {
  t.find = t.find || 'Find the {x}!';
  t.pop = t.pop || 'Pop the {x}!';
  t.match = t.match || 'Match the picture and the word!';
});

// Các nhóm chủ đề trên trang chủ
const TOPIC_GROUPS = [
  { en: 'First Words', vi: 'Làm quen', icon: '⭐', ids: ['alphabet', 'numbers', 'colors', 'shapes'] },
  { en: 'Animals', vi: 'Thế giới động vật', icon: '🐾', ids: ['animals', 'zoo', 'sea', 'bugs'] },
  { en: 'On the Go', vi: 'Xe cộ', icon: '🚦', ids: ['vehicles', 'construction'] },
  { en: 'Yummy!', vi: 'Đồ ăn ngon', icon: '😋', ids: ['fruits', 'vegetables', 'food'] },
  {
    en: 'Me & My World', vi: 'Bé và thế giới quanh bé', icon: '🌍',
    ids: ['body', 'family', 'feelings', 'actions', 'clothes', 'home', 'toys', 'school', 'jobs', 'music', 'weather'],
  },
];
