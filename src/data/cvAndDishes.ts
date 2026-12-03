export interface CVSectionItem {
  id: string;
  order: number;
  title: string;
  kicker: string;
  summary: string;
  details: {
    label?: string;
    items: string[];
  }[];
  highlightStat?: string;
}

export interface Ingredient {
  id: string;
  name: string;
  category: string;
  iconKey: string;
  isCorrect: boolean;
  unlockSectionId?: string;
  funnyReactionTitle?: string;
  funnyReactionText?: string;
  funnyIconKey?: 'burnt' | 'dizzy' | 'spicy' | 'frog' | 'soap' | 'cat';
}

export interface Dish {
  id: 'pho-bo' | 'banh-mi-chao' | 'croissant' | 'pizza';
  name: string;
  cuisine: string;
  difficulty: string;
  prepTime: string;
  cookingMethod: string;
  description: string;
  potLabel: string;
  finishedNote: string;
  accentHex: string;
  ingredients: Ingredient[];
}

export interface PenaltyChallenge {
  id: string;
  title: string;
  instruction: string;
  buttonLabel: string;
  requiredTaps: number;
  progressVerb: string;
  iconKey: 'fan' | 'soap' | 'mic' | 'whisk';
}

export const PROFILE_INFO = {
  fullName: 'Đoàn Minh Anh',
  role: 'Sinh viên năm nhất · Ngành Khoa học dữ liệu',
  university: 'Trường Đại học Ngoại thương',
  faculty: 'Trường Công nghệ và Khoa học ứng dụng',
  phone: '0973654xxx',
  email: 'minandoann@gmail.com',
  address: '185 phố Chùa Láng, Láng Thượng, Đống Đa, Hà Nội',
  dob: '06/01/2008',
  intro:
    'Mình là Minh Anh, sinh viên năm nhất ngành Khoa học dữ liệu tại Trường Đại học Ngoại thương. Mình hoạt bát, nhiệt tình, thích giao lưu và đã có kinh nghiệm tổ chức, dẫn chương trình ở trường và địa phương. Mình mong muốn xây dựng nền tảng chuyên môn vững chắc và tiếp tục rèn luyện qua các hoạt động thực tế.',
  pdfPath: '/assets/aistudio/CV_Doan_Minh_Anh_5d6e8963.pdf',
};

export const CV_SECTIONS: CVSectionItem[] = [
  {
    id: 'intro-contact',
    order: 1,
    title: 'Giới thiệu & Thông tin liên hệ',
    kicker: 'Hồ sơ bếp trưởng',
    highlightStat: 'ĐH Ngoại thương · 06/01/2008',
    summary: PROFILE_INFO.intro,
    details: [
      {
        label: 'Thông tin cá nhân',
        items: [
          'Họ và tên: Đoàn Minh Anh · Ngày sinh: 06/01/2008',
          'Điện thoại: 0973654xxx · Email: minandoann@gmail.com',
          'Địa chỉ: 185 phố Chùa Láng, Láng Thượng, Đống Đa, Hà Nội',
        ],
      },
    ],
  },
  {
    id: 'education',
    order: 2,
    title: 'Học vấn & Điểm xét tuyển',
    kicker: 'Nền tảng tri thức',
    highlightStat: 'HSA 110/150 · Toán 9,0',
    summary:
      'Sinh viên năm nhất ngành Khoa học dữ liệu với nền tảng vững vàng cả Toán học lẫn Ngữ văn.',
    details: [
      {
        label: 'Trường Đại học Ngoại thương',
        items: [
          'Trường Công nghệ và Khoa học ứng dụng · Ngành Khoa học dữ liệu · Sinh viên năm nhất',
          'Trúng tuyển bằng phương thức xét tuyển HSA: 110/150 điểm',
        ],
      },
      {
        label: 'Trường THPT Đa Phúc',
        items: ['Điểm thi tốt nghiệp THPT Quốc gia: Toán 9,0 · Ngữ văn 8,75'],
      },
    ],
  },
  {
    id: 'achievements',
    order: 3,
    title: 'Thành tích nổi bật',
    kicker: 'Gia vị tự hào',
    highlightStat: '12 năm HS Giỏi / Xuất sắc',
    summary:
      'Bền bỉ giữ vững phong độ học tập suốt 12 năm phổ thông cùng các giải thưởng văn chương và phong trào.',
    details: [
      {
        label: 'Danh hiệu & Giải thưởng',
        items: [
          '12 năm liền đạt danh hiệu Học sinh Giỏi, Học sinh Xuất sắc',
          'Học sinh giỏi chuyên Văn bậc THCS',
          'Giải Ba Học sinh giỏi môn Ngữ văn cấp thành phố Thái Bình',
          'Khen thưởng Thanh niên tiêu biểu xuất sắc trong hoạt động hè',
        ],
      },
    ],
  },
  {
    id: 'experience',
    order: 4,
    title: 'Kinh nghiệm làm việc',
    kicker: 'Thực chiến đứng lớp',
    highlightStat: 'Gia sư Toán 10 & 11',
    summary:
      'Truyền đạt tư duy logic và đồng hành cùng học sinh THPT qua công việc giảng dạy thực tế.',
    details: [
      {
        label: 'Gia sư · Công việc làm thêm hiện tại',
        items: [
          'Môn phụ trách: Toán 10, Toán 11',
          'Rèn luyện kỹ năng giải thích mạch lạc, kiên nhẫn và hệ thống hóa kiến thức',
        ],
      },
    ],
  },
  {
    id: 'leadership',
    order: 5,
    title: 'Hoạt động & Vai trò lãnh đạo',
    kicker: 'Giữ lửa tập thể',
    highlightStat: '3 năm Ban cán sự · MC',
    summary:
      'Luôn là nhân tố kết nối trong lớp học, trường học và các hoạt động thanh niên tại địa phương.',
    details: [
      {
        label: 'Bậc THPT & THCS',
        items: [
          'Thành viên ban cán sự lớp trong suốt 3 năm THPT',
          'Tổ chức các chương trình giao lưu và lễ chia tay cuối năm lớp 12 cho lớp',
          'Tham gia dẫn dắt và tuyên truyền các hoạt động văn nghệ của trường, lớp',
          'Liên đội trưởng năm lớp 9 (Bậc THCS)',
        ],
      },
      {
        label: 'Tại địa phương',
        items: [
          'Tham gia các hoạt động hè và hoạt động thanh niên tại thôn, xã',
          'Làm MC tại lễ hội giao lưu làng xóm của thôn',
        ],
      },
    ],
  },
  {
    id: 'skills-strengths',
    order: 6,
    title: 'Kỹ năng & Điểm mạnh',
    kicker: 'Kỹ thuật đứng bếp',
    highlightStat: 'MC · Tổ chức sự kiện · Văn nghệ',
    summary:
      'Kết hợp giữa khả năng tổ chức, dẫn dắt sân khấu và tinh thần nhiệt huyết, ham học hỏi.',
    details: [
      {
        label: 'Kỹ năng chuyên môn & mềm',
        items: [
          'Tổ chức chương trình, sự kiện cho tập thể',
          'Dẫn chương trình (MC), giao tiếp trước đám đông',
          'Quản lý lớp, đội nhóm · Văn nghệ: hát, nhảy, múa',
        ],
      },
      {
        label: 'Điểm mạnh cá nhân',
        items: [
          'Hoạt bát, năng nổ, nhiệt tình · Yêu thích giao lưu và văn nghệ',
          'Thích tìm tòi, khám phá điều mới mẻ, khác lạ',
        ],
      },
    ],
  },
  {
    id: 'growth-hobbies',
    order: 7,
    title: 'Định hướng cải thiện & Sở thích',
    kicker: 'Hương vị đời thường',
    highlightStat: '5 sở thích · Không ngừng bứt phá',
    summary:
      'Luôn nhìn nhận điểm cần hoàn thiện để tự tin hơn, đồng thời nạp năng lượng từ ẩm thực và những chuyến đi.',
    details: [
      {
        label: 'Đang cải thiện',
        items: [
          'Tự tin hơn vào kiến thức và năng lực của bản thân',
          'Mạnh dạn thử sức với điều mới',
        ],
      },
      {
        label: 'Sở thích cá nhân',
        items: [
          'Du lịch cảnh đẹp · Chụp ảnh check-in · Thưởng thức ẩm thực',
          'Đi dạo ngắm phố · Mua sắm, săn ưu đãi giá tốt',
        ],
      },
    ],
  },
];

export const PENALTY_CHALLENGES: PenaltyChallenge[] = [
  {
    id: 'blow-smoke',
    title: 'Ối! Nồi bốc khói nghi ngút rồi!',
    instruction: 'Bấm liên tục để thổi nguội nồi và tản khói trước khi nấu tiếp nhé.',
    buttonLabel: 'Phù phù! Thổi khói',
    requiredTaps: 3,
    progressVerb: 'lần thổi',
    iconKey: 'fan',
  },
  {
    id: 'wash-hands',
    title: 'Cảnh báo vệ sinh an toàn thực phẩm!',
    instruction: 'Lỡ chạm vào nguyên liệu lạ rồi, hãy rửa sạch tay với bọt xà phòng nào.',
    buttonLabel: 'Xoa tay rửa sạch',
    requiredTaps: 3,
    progressVerb: 'lần chà xà phòng',
    iconKey: 'soap',
  },
  {
    id: 'mc-tongue-twister',
    title: 'Thử thách MC Minh Anh!',
    instruction:
      'Đọc nhanh trong đầu câu: "Nồi đồng nấu ốc, nồi đất nấu ếch" và gõ nhịp 3 lần để lấy lại phong độ.',
    buttonLabel: 'Đọc trôi chảy +1',
    requiredTaps: 3,
    progressVerb: 'nhịp MC',
    iconKey: 'mic',
  },
  {
    id: 'stir-pan',
    title: 'Khuấy đều cứu nguy cho chảo!',
    instruction: 'Nguyên liệu lạ sắp dính chảo rồi! Bấm khuấy nhanh 4 vòng để dọn sạch chảo.',
    buttonLabel: 'Khuấy chảo ngay',
    requiredTaps: 4,
    progressVerb: 'vòng khuấy',
    iconKey: 'whisk',
  },
];

export const DISHES: Dish[] = [
  {
    id: 'pho-bo',
    name: 'Phở Bò Hà Nội',
    cuisine: 'Ẩm thực Việt Nam',
    difficulty: 'Truyền thống',
    prepTime: '7 bước nấu',
    cookingMethod: 'Hầm nồi nước dùng',
    description:
      'Tô phở nóng hổi đậm hương thảo mộc phố Chùa Láng. Nhặt đủ 7 nguyên liệu chuẩn vị để mở khóa trọn vẹn hồ sơ Minh Anh.',
    potLabel: 'Nồi nước dùng Phở',
    finishedNote: 'Nước dùng trong veo, bánh phở mềm mượt thơm lừng mùi quế hồi và gừng nướng.',
    accentHex: '#D95D24',
    ingredients: [
      {
        id: 'pho-1',
        name: 'Bánh phở tươi',
        category: 'Tinh bột',
        iconKey: 'noodles',
        isCorrect: true,
        unlockSectionId: 'intro-contact',
      },
      {
        id: 'pho-2',
        name: 'Thịt bò tái nạm',
        category: 'Đạm chính',
        iconKey: 'beef',
        isCorrect: true,
        unlockSectionId: 'education',
      },
      {
        id: 'pho-3',
        name: 'Nước dùng xương hầm',
        category: 'Cốt vị',
        iconKey: 'broth',
        isCorrect: true,
        unlockSectionId: 'achievements',
      },
      {
        id: 'pho-4',
        name: 'Hoa hồi & Quế chi',
        category: 'Thảo mộc',
        iconKey: 'anise',
        isCorrect: true,
        unlockSectionId: 'experience',
      },
      {
        id: 'pho-5',
        name: 'Gừng nướng thơm',
        category: 'Gia vị',
        iconKey: 'ginger',
        isCorrect: true,
        unlockSectionId: 'leadership',
      },
      {
        id: 'pho-6',
        name: 'Hành lá & Ngò gai',
        category: 'Rau thơm',
        iconKey: 'herb',
        isCorrect: true,
        unlockSectionId: 'skills-strengths',
      },
      {
        id: 'pho-7',
        name: 'Chanh tươi & Ớt lát',
        category: 'Điểm nhấn',
        iconKey: 'lime',
        isCorrect: true,
        unlockSectionId: 'growth-hobbies',
      },
      {
        id: 'pho-bad-1',
        name: 'Sầu riêng chín',
        category: 'Trái cây lạ',
        iconKey: 'durian',
        isCorrect: false,
        funnyReactionTitle: 'Phở sầu riêng?!',
        funnyReactionText:
          'Cả khu phố Chùa Láng quay sang nhìn nồi phở của bạn vì mùi hương quá sức tưởng tượng!',
        funnyIconKey: 'dizzy',
      },
      {
        id: 'pho-bad-2',
        name: 'Kem đánh răng bạc hà',
        category: 'Gia vị nhầm',
        iconKey: 'toothpaste',
        isCorrect: false,
        funnyReactionTitle: 'The mát quá đà!',
        funnyReactionText: 'Nước dùng bỗng mát lạnh như gió mùa Đông Bắc, thực khách xin phép đứng hình.',
        funnyIconKey: 'soap',
      },
      {
        id: 'pho-bad-3',
        name: 'Trân châu đường đen',
        category: 'Topping trà sữa',
        iconKey: 'boba',
        isCorrect: false,
        funnyReactionTitle: 'Nồi phở hóa trà sữa!',
        funnyReactionText: 'Cho trân châu vào phở bò là một sáng tạo hơi... vượt rào rồi đầu bếp ơi.',
        funnyIconKey: 'cat',
      },
      {
        id: 'pho-bad-4',
        name: 'Kẹo dẻo hình gấu',
        category: 'Đồ ngọt',
        iconKey: 'candy',
        isCorrect: false,
        funnyReactionTitle: 'Kẹo tan thành cầu vồng!',
        funnyReactionText: 'Nước dùng chuyển màu hồng pastel, không giống phở Hà Nội chút nào đâu.',
        funnyIconKey: 'burnt',
      },
      {
        id: 'pho-bad-5',
        name: 'Ớt siêu cay x100',
        category: 'Cảnh báo cay',
        iconKey: 'chili',
        isCorrect: false,
        funnyReactionTitle: 'Báo động cấp độ cay!',
        funnyReactionText: 'Hơi cay bốc lên khiến cả bếp phải nhảy điệu văn nghệ để hạ nhiệt!',
        funnyIconKey: 'spicy',
      },
      {
        id: 'pho-bad-6',
        name: 'Phô mai lát vuông',
        category: 'Sữa béo',
        iconKey: 'cheese',
        isCorrect: false,
        funnyReactionTitle: 'Phở kéo sợi chăng?',
        funnyReactionText: 'Phô mai rất ngon trên pizza nhưng thả vào nước dùng phở thì hơi sai sai.',
        funnyIconKey: 'frog',
      },
    ],
  },
  {
    id: 'banh-mi-chao',
    name: 'Bánh Mì Chảo Phố Cổ',
    cuisine: 'Ẩm thực Việt Nam',
    difficulty: 'Dễ làm',
    prepTime: '7 bước nấu',
    cookingMethod: 'Áp chảo gang nóng',
    description:
      'Chảo gang xèo xèo thơm nức mùi patê và trứng ốp la lòng đào. Chọn đúng 7 nguyên liệu để bày lên mâm.',
    potLabel: 'Chảo gang nóng hổi',
    finishedNote: 'Ổ bánh mì vỏ giòn ruột xốp chấm cùng nước sốt cà chua patê sánh mịn.',
    accentHex: '#C2410C',
    ingredients: [
      {
        id: 'bm-1',
        name: 'Bánh mì vỏ giòn',
        category: 'Nền tảng',
        iconKey: 'baguette',
        isCorrect: true,
        unlockSectionId: 'intro-contact',
      },
      {
        id: 'bm-2',
        name: 'Trứng gà ốp la',
        category: 'Đạm chính',
        iconKey: 'egg',
        isCorrect: true,
        unlockSectionId: 'education',
      },
      {
        id: 'bm-3',
        name: 'Patê gan béo ngậy',
        category: 'Đặc trưng',
        iconKey: 'pate',
        isCorrect: true,
        unlockSectionId: 'achievements',
      },
      {
        id: 'bm-4',
        name: 'Xúc xích nướng',
        category: 'Topping',
        iconKey: 'sausage',
        isCorrect: true,
        unlockSectionId: 'experience',
      },
      {
        id: 'bm-5',
        name: 'Sốt cà chua sánh',
        category: 'Nước sốt',
        iconKey: 'tomato',
        isCorrect: true,
        unlockSectionId: 'leadership',
      },
      {
        id: 'bm-6',
        name: 'Dưa leo & Đồ chua',
        category: 'Thanh mát',
        iconKey: 'cucumber',
        isCorrect: true,
        unlockSectionId: 'skills-strengths',
      },
      {
        id: 'bm-7',
        name: 'Hành phi thơm giòn',
        category: 'Hoàn thiện',
        iconKey: 'garlic',
        isCorrect: true,
        unlockSectionId: 'growth-hobbies',
      },
      {
        id: 'bm-bad-1',
        name: 'Mắm tôm nguyên chất',
        category: 'Gia vị mạnh',
        iconKey: 'shrimp-paste',
        isCorrect: false,
        funnyReactionTitle: 'Chảo bánh mì bốc mùi lạ!',
        funnyReactionText: 'Mắm tôm hợp bún đậu hơn là áp chảo cùng patê bơ sữa bạn ơi!',
        funnyIconKey: 'dizzy',
      },
      {
        id: 'bm-bad-2',
        name: 'Đá viên tinh khiết',
        category: 'Làm lạnh',
        iconKey: 'ice',
        isCorrect: false,
        funnyReactionTitle: 'Xèo xèo tắt bếp!',
        funnyReactionText: 'Thả đá viên vào chảo dầu nóng làm nước bắn tung tóe khắp bếp!',
        funnyIconKey: 'burnt',
      },
      {
        id: 'bm-bad-3',
        name: 'Siro sô-cô-la',
        category: 'Đồ ngọt',
        iconKey: 'chocolate',
        isCorrect: false,
        funnyReactionTitle: 'Trứng ốp la vị cacao?!',
        funnyReactionText: 'Ngọt ngào nhưng hơi lệch pha với món bánh mì chảo mặn mà rồi.',
        funnyIconKey: 'cat',
      },
      {
        id: 'bm-bad-4',
        name: 'Mù tạt xanh Wasabi',
        category: 'Cay nồng',
        iconKey: 'wasabi',
        isCorrect: false,
        funnyReactionTitle: 'Xộc lên tận đỉnh đầu!',
        funnyReactionText: 'Một thìa wasabi khiến đầu bếp cay mắt không nhìn thấy đĩa rau thơm.',
        funnyIconKey: 'spicy',
      },
      {
        id: 'bm-bad-5',
        name: 'Nước rửa chén hương chanh',
        category: 'Đồ gia dụng',
        iconKey: 'soap',
        isCorrect: false,
        funnyReactionTitle: 'Bong bóng bay đầy bếp!',
        funnyReactionText: 'Khoan đã! Đó là chai rửa chảo chứ không phải dầu ăn đâu nhé.',
        funnyIconKey: 'soap',
      },
      {
        id: 'bm-bad-6',
        name: 'Mì gói sống bẻ vụn',
        category: 'Ăn vặt',
        iconKey: 'noodles',
        isCorrect: false,
        funnyReactionTitle: 'Giòn nhưng sai đề!',
        funnyReactionText: 'Cần bánh mì nóng giòn chứ không phải mì tôm sống đâu nha.',
        funnyIconKey: 'frog',
      },
    ],
  },
  {
    id: 'croissant',
    name: 'Bánh Croissant Bơ Pháp',
    cuisine: 'Bánh ngọt Pháp',
    difficulty: 'Tinh tế',
    prepTime: '7 bước nướng',
    cookingMethod: 'Nướng lò vàng giòn',
    description:
      'Chiếc bánh sừng bò ngàn lớp thơm lừng hương bơ Pháp. Chọn đúng 7 nguyên liệu chuẩn tiệm bánh Paris.',
    potLabel: 'Lò nướng tiệm bánh',
    finishedNote: 'Lớp vỏ vàng óng giòn rụm, bên trong tách lớp tổ ong mềm thơm vị bơ lạt.',
    accentHex: '#B45309',
    ingredients: [
      {
        id: 'cr-1',
        name: 'Bột mì Pháp số 55',
        category: 'Cốt bánh',
        iconKey: 'flour',
        isCorrect: true,
        unlockSectionId: 'intro-contact',
      },
      {
        id: 'cr-2',
        name: 'Bơ lạt Normandy',
        category: 'Cán lớp',
        iconKey: 'butter',
        isCorrect: true,
        unlockSectionId: 'education',
      },
      {
        id: 'cr-3',
        name: 'Men nở tự nhiên',
        category: 'Ủ bột',
        iconKey: 'yeast',
        isCorrect: true,
        unlockSectionId: 'achievements',
      },
      {
        id: 'cr-4',
        name: 'Sữa tươi thanh trùng',
        category: 'Hòa bột',
        iconKey: 'milk',
        isCorrect: true,
        unlockSectionId: 'experience',
      },
      {
        id: 'cr-5',
        name: 'Đường cát mịn',
        category: 'Ngọt thanh',
        iconKey: 'sugar',
        isCorrect: true,
        unlockSectionId: 'leadership',
      },
      {
        id: 'cr-6',
        name: 'Trứng gà phết mặt',
        category: 'Lên màu',
        iconKey: 'egg',
        isCorrect: true,
        unlockSectionId: 'skills-strengths',
      },
      {
        id: 'cr-7',
        name: 'Muối biển tinh khiết',
        category: 'Cân vị',
        iconKey: 'salt',
        isCorrect: true,
        unlockSectionId: 'growth-hobbies',
      },
      {
        id: 'cr-bad-1',
        name: 'Nước mắm nhĩ 40 độ',
        category: 'Gia vị mặn',
        iconKey: 'fish-sauce',
        isCorrect: false,
        funnyReactionTitle: 'Croissant hương biển Đông!',
        funnyReactionText: 'Thợ làm bánh Pháp nghe mùi nước mắm trong lò nướng liền ngất xỉu nhẹ.',
        funnyIconKey: 'dizzy',
      },
      {
        id: 'cr-bad-2',
        name: 'Hành tím phi giòn',
        category: 'Rau củ',
        iconKey: 'garlic',
        isCorrect: false,
        funnyReactionTitle: 'Bánh sừng bò vị xôi mặn!',
        funnyReactionText: 'Hành phi rất thơm nhưng không thuộc về công thức bánh ngọt Paris đâu.',
        funnyIconKey: 'cat',
      },
      {
        id: 'cr-bad-3',
        name: 'Tương ớt siêu cay',
        category: 'Nước chấm',
        iconKey: 'chili',
        isCorrect: false,
        funnyReactionTitle: 'Chiếc bánh bốc lửa!',
        funnyReactionText: 'Bánh croissant đỏ rực như ngọn đuốc, khách uống hết 3 ly sữa vẫn cay.',
        funnyIconKey: 'spicy',
      },
      {
        id: 'cr-bad-4',
        name: 'Cà chua bi dầm',
        category: 'Rau quả',
        iconKey: 'tomato',
        isCorrect: false,
        funnyReactionTitle: 'Bột ướt nhẹp rồi!',
        funnyReactionText: 'Cà chua làm hỏng kết cấu cán bơ ngàn lớp mất tiêu rồi bạn ơi.',
        funnyIconKey: 'burnt',
      },
      {
        id: 'cr-bad-5',
        name: 'Trà xanh matcha... quá hạn',
        category: 'Bột lạ',
        iconKey: 'wasabi',
        isCorrect: false,
        funnyReactionTitle: 'Hòa nhầm mù tạt?!',
        funnyReactionText: 'Màu xanh y hệt matcha nhưng cắn vào mới biết là mù tạt xanh!',
        funnyIconKey: 'frog',
      },
      {
        id: 'cr-bad-6',
        name: 'Bọt xà phòng thơm',
        category: 'Nhầm lẫn',
        iconKey: 'soap',
        isCorrect: false,
        funnyReactionTitle: 'Bánh nở bong bóng!',
        funnyReactionText: 'Bánh phồng to đẹp mắt nhưng toàn mùi hoa oải hương rửa tay.',
        funnyIconKey: 'soap',
      },
    ],
  },
  {
    id: 'pizza',
    name: 'Pizza Margherita Ý',
    cuisine: 'Ẩm thực Ý',
    difficulty: 'Vui nhộn',
    prepTime: '7 bước nướng',
    cookingMethod: 'Lò gạch truyền thống',
    description:
      'Chiếc bánh Pizza chuẩn 3 màu cờ Ý đỏ – trắng – xanh. Pick đủ 7 nguyên liệu thật để mở toàn bộ CV.',
    potLabel: 'Lò nướng củi Napoli',
    finishedNote: 'Đế bánh viền phồng xém nhẹ, phô mai tan chảy quyện sốt cà chua và húng quế.',
    accentHex: '#B91C1C',
    ingredients: [
      {
        id: 'pz-1',
        name: 'Đế bột ủ lạnh',
        category: 'Nền bánh',
        iconKey: 'flour',
        isCorrect: true,
        unlockSectionId: 'intro-contact',
      },
      {
        id: 'pz-2',
        name: 'Sốt cà chua Ý',
        category: 'Nền sốt',
        iconKey: 'tomato',
        isCorrect: true,
        unlockSectionId: 'education',
      },
      {
        id: 'pz-3',
        name: 'Phô mai Mozzarella',
        category: 'Kéo sợi',
        iconKey: 'cheese',
        isCorrect: true,
        unlockSectionId: 'achievements',
      },
      {
        id: 'pz-4',
        name: 'Lá húng quế tươi',
        category: 'Hương thơm',
        iconKey: 'herb',
        isCorrect: true,
        unlockSectionId: 'experience',
      },
      {
        id: 'pz-5',
        name: 'Dầu ô liu nguyên chất',
        category: 'Béo thơm',
        iconKey: 'olive-oil',
        isCorrect: true,
        unlockSectionId: 'leadership',
      },
      {
        id: 'pz-6',
        name: 'Tỏi băm phi nhẹ',
        category: 'Gia vị',
        iconKey: 'garlic',
        isCorrect: true,
        unlockSectionId: 'skills-strengths',
      },
      {
        id: 'pz-7',
        name: 'Muối biển mịn',
        category: 'Cân vị',
        iconKey: 'salt',
        isCorrect: true,
        unlockSectionId: 'growth-hobbies',
      },
      {
        id: 'pz-bad-1',
        name: 'Dưa hấu cắt lát',
        category: 'Trái cây',
        iconKey: 'watermelon',
        isCorrect: false,
        funnyReactionTitle: 'Hội đồng ẩm thực Ý phản đối!',
        funnyReactionText: 'Dứa trên pizza đã gây tranh cãi, nay thêm dưa hấu nướng thì lò gạch cũng bó tay!',
        funnyIconKey: 'dizzy',
      },
      {
        id: 'pz-bad-2',
        name: 'Đậu phụ thối',
        category: 'Món lạ',
        iconKey: 'tofu',
        isCorrect: false,
        funnyReactionTitle: 'Hương vị thách thức khứu giác!',
        funnyReactionText: 'Mở cửa lò nướng ra mà cả đội văn nghệ chạy tán loạn hết rồi!',
        funnyIconKey: 'frog',
      },
      {
        id: 'pz-bad-3',
        name: 'Trân châu trắng',
        category: 'Topping trà sữa',
        iconKey: 'boba',
        isCorrect: false,
        funnyReactionTitle: 'Pizza nhai sần sật!',
        funnyReactionText: 'Mozzarella kéo sợi chứ không cần trân châu giòn dai đâu nhé.',
        funnyIconKey: 'cat',
      },
      {
        id: 'pz-bad-4',
        name: 'Nước cốt dừa đặc',
        category: 'Chè ngọt',
        iconKey: 'milk',
        isCorrect: false,
        funnyReactionTitle: 'Pizza vị chè thái!',
        funnyReactionText: 'Ngon nhưng lại biến thành món tráng miệng mất rồi.',
        funnyIconKey: 'burnt',
      },
      {
        id: 'pz-bad-5',
        name: 'Ớt bột siêu cay',
        category: 'Cảnh báo',
        iconKey: 'chili',
        isCorrect: false,
        funnyReactionTitle: 'Lò nướng phun lửa!',
        funnyReactionText: 'Pizza Margherita cần dịu dàng thanh mát, không cần cay xé lưỡi đâu.',
        funnyIconKey: 'spicy',
      },
      {
        id: 'pz-bad-6',
        name: 'Kẹo mút dâu tây',
        category: 'Kẹo ngọt',
        iconKey: 'candy',
        isCorrect: false,
        funnyReactionTitle: 'Dính chặt lên xẻng bánh!',
        funnyReactionText: 'Kẹo chảy dính vào đế lò nướng khiến đầu bếp phải cạo muốn xỉu.',
        funnyIconKey: 'soap',
      },
    ],
  },
];
