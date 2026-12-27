export interface ArtworkPlate {
  id: string;
  figLabel: string;
  title: string;
  era: string;
  src: string;
  alt: string;
  caption: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  phase: string;
  title: string;
  summary: string;
  detail: string;
}

export interface Commander {
  name: string;
  title: string;
  role: string;
}

export interface BattlePhase {
  id: number;
  label: string;
  timeframe: string;
  headline: string;
  description: string;
  tacticalNote: string;
}

export interface DecisiveBattle {
  id: 'rach-gam' | 'ngoc-hoi';
  campaignId: 'xiem' | 'thanh';
  sectionIndex: string;
  name: string;
  date: string;
  location: string;
  subtitle: string;
  artwork: ArtworkPlate;
  terrainAdvantage: string;
  tacticalArt: string;
  phases: BattlePhase[];
}

export interface CampaignData {
  id: 'xiem' | 'thanh';
  partLabel: string;
  era: string;
  title: string;
  subtitle: string;
  enemySummary: string;
  causes: {
    heading: string;
    points: {
      index: string;
      title: string;
      description: string;
    }[];
  };
  leadership: {
    chiefName: string;
    chiefTitle: string;
    chiefPortrait: ArtworkPlate;
    chiefBio: string;
    keyQuote: string;
    commanders: Commander[];
  };
  developments: TimelineEvent[];
  decisiveBattle: DecisiveBattle;
  outcomes: {
    results: string[];
    significance: string[];
    epicQuote: {
      text: string;
      attribution: string;
    };
  };
}

export const ARTWORK_PLATES: Record<string, ArtworkPlate> = {
  hero: {
    id: 'hero',
    figLabel: 'Hình 1',
    title: 'Quang Trung Thân Chinh Xuất Quân',
    era: '1788 – 1789',
    src: '/src/assets/images/hero_tay_son_epic_1796132949276.jpg',
    alt: 'Hoàng đế Quang Trung Nguyễn Huệ cưỡi voi chiến dẫn đại quân Tây Sơn tiến quân dưới ánh bình minh',
    caption: 'Hình 1 — Hoàng đế Quang Trung ngự voi chiến dẫn đại quân Tây Sơn.',
  },
  rachGam: {
    id: 'rachGam',
    figLabel: 'Hình 2',
    title: 'Đại Thắng Rạch Gầm – Xoài Mút',
    era: '20/1/1785',
    src: '/src/assets/images/rach_gam_xoai_mut_victory_1796132949535.jpg',
    alt: 'Thủy chiến Rạch Gầm - Xoài Mút năm 1785 trên sông Tiền',
    caption: 'Hình 2 — Thủy quân Tây Sơn phục kích thiêu rụi 300 chiến thuyền Xiêm.',
  },
  portrait: {
    id: 'portrait',
    figLabel: 'Hình 3',
    title: 'Chân Dung Hoàng Đế Quang Trung',
    era: '1753 – 1792',
    src: '/src/assets/images/nguyen_hue_portrait_epic_1796132950936.jpg',
    alt: 'Chân dung Hoàng đế Quang Trung Nguyễn Huệ trong chiến bào đỏ thêu rồng vàng',
    caption: 'Hình 3 — Anh hùng áo vải cờ đào Nguyễn Huệ.',
  },
  ngocHoi: {
    id: 'ngocHoi',
    figLabel: 'Hình 4',
    title: 'Trận Quyết Chiến Ngọc Hồi – Đống Đa',
    era: 'Mùng 5 Tết 1789',
    src: '/src/assets/images/ngoc_hoi_dong_da_victory_1796132951755.jpg',
    alt: 'Trận Ngọc Hồi - Đống Đa mùa xuân 1789',
    caption: 'Hình 4 — Mộc rơm tẩm nước và tượng binh xung phong phá lũy Ngọc Hồi.',
  },
  triumph: {
    id: 'triumph',
    figLabel: 'Hình 5',
    title: 'Khải Hoàn Tiến Vào Thăng Long',
    era: 'Trưa Mùng 5 Tết 1789',
    src: '/src/assets/images/thang_long_triumph_spring_1796132952888.jpg',
    alt: 'Hoàng đế Quang Trung tiến vào kinh thành Thăng Long mùa xuân 1789',
    caption: 'Hình 5 — Khúc khải hoàn giữa rừng hoa đào Thăng Long.',
  },
};

export interface HeroMetric {
  target: number;
  suffix: string;
  formatLocale: boolean;
  label: string;
  detail: string;
}

export const HERO_METRICS: HeroMetric[] = [
  {
    target: 1785,
    suffix: '',
    formatLocale: false,
    label: 'Rạch Gầm – Xoài Mút',
    detail: 'Quét sạch quân Xiêm trong một đêm',
  },
  {
    target: 50000,
    suffix: '+',
    formatLocale: true,
    label: 'Binh lực Xiêm tan rã',
    detail: '300 chiến thuyền chìm trên sông Tiền',
  },
  {
    target: 1789,
    suffix: '',
    formatLocale: false,
    label: 'Ngọc Hồi – Đống Đa',
    detail: 'Đại phá quân Thanh trong 5 ngày Tết',
  },
  {
    target: 290000,
    suffix: '',
    formatLocale: true,
    label: 'Quân Thanh đại bại',
    detail: 'Hành quân thần tốc hơn 1.000 km',
  },
];

export const CAMPAIGNS: CampaignData[] = [
  {
    id: 'xiem',
    partLabel: 'Phần I · Phương Nam',
    era: '1784 – 1785',
    title: 'Kháng Chiến Chống Quân Xiêm',
    subtitle: 'Trận thủy chiến phục kích kinh điển giữ trọn bờ cõi Nam Bộ.',
    enemySummary: '5 vạn quân Xiêm · 300 chiến thuyền',
    causes: {
      heading: 'Nguyên nhân bùng nổ',
      points: [
        {
          index: '01',
          title: 'Nguyễn Ánh cầu viện',
          description: 'Thất trận ở Gia Định, Nguyễn Ánh sang Băng Cốc cầu cứu vua Xiêm Rama I.',
        },
        {
          index: '02',
          title: 'Dã tâm của vương triều Xiêm',
          description: 'Xiêm lợi dụng cơ hội mang quân sang thôn tính đất Nam Bộ trù phú.',
        },
        {
          index: '03',
          title: 'Quân Xiêm tàn phá Gia Định',
          description: 'Giữa 1784, 5 vạn quân Xiêm tiến vào cướp bóc, tàn sát dân lành.',
        },
      ],
    },
    leadership: {
      chiefName: 'Nguyễn Huệ',
      chiefTitle: 'Thống soái Tây Sơn',
      chiefPortrait: ARTWORK_PLATES.portrait,
      chiefBio:
        'Tiến quân vào Nam, Nguyễn Huệ trực tiếp khảo sát khúc sông Tiền từ Rạch Gầm đến Xoài Mút, chọn cù lao Thới Sơn và hai bên bờ rậm rạp để giăng bẫy phục kích tiêu diệt gọn hạm đội địch.',
      keyQuote: 'Chọn đất hiểm giăng lưới, nhử chỗ kiêu căng mà đánh úp.',
      commanders: [
        {
          name: 'Nguyễn Huệ',
          title: 'Tổng chỉ huy',
          role: 'Hoạch định thế trận mai phục thủy – bộ – pháo binh.',
        },
        {
          name: 'Trương Văn Đa',
          title: 'Phò mã · Trấn thủ',
          role: 'Rút lui chiến lược về Mỹ Tho, giữ vững lực lượng chờ đại quân.',
        },
      ],
    },
    developments: [
      {
        id: 'xiem-1',
        date: '07/1784',
        phase: 'Đợt 1',
        title: 'Quân Xiêm xâm lược Gia Định',
        summary: '5 vạn quân thủy bộ Xiêm chiếm nửa vùng Gia Định, đóng tại Trà Tân.',
        detail: '2 vạn thủy quân đổ bộ Kiên Giang, 3 vạn bộ binh tiến qua Chân Lạp áp sát miền Tây.',
      },
      {
        id: 'xiem-2',
        date: 'Cuối 1784',
        phase: 'Đợt 2',
        title: 'Tây Sơn rút về Mỹ Tho',
        summary: 'Trương Văn Đa tránh thế mạnh ban đầu, báo tin khẩn ra Quy Nhơn.',
        detail: 'Bảo toàn toàn vẹn lực lượng, khiến tướng Xiêm chủ quan khinh địch.',
      },
      {
        id: 'xiem-3',
        date: '01/1785',
        phase: 'Đợt 3',
        title: 'Bố trí trận địa sông Tiền',
        summary: 'Nguyễn Huệ đặt pháo trên cù lao Thới Sơn, giấu thuyền trong lạch rạch.',
        detail: 'Khúc sông dài 7 km hóa thành tử địa chờ thủy triều rút.',
      },
      {
        id: 'xiem-4',
        date: '20/01/1785',
        phase: 'Đợt 4',
        title: 'Toàn thắng Rạch Gầm – Xoài Mút',
        summary: 'Nhử địch vào bẫy, khóa hai đầu, hỏa công thiêu rụi 300 chiến thuyền.',
        detail: 'Chỉ trong một đêm, 5 vạn quân Xiêm tan rã hoàn toàn.',
      },
    ],
    decisiveBattle: {
      id: 'rach-gam',
      campaignId: 'xiem',
      sectionIndex: 'Trận Quyết Chiến I',
      name: 'Rạch Gầm – Xoài Mút',
      date: '19 – 20/1/1785',
      location: 'Sông Tiền (Tiền Giang)',
      subtitle: 'Thế trận thiên la địa võng trên sóng nước Cửu Long.',
      artwork: ARTWORK_PLATES.rachGam,
      terrainAdvantage: 'Lòng sông rộng, bờ rậm rạp, cù lao Thới Sơn chia đôi dòng nước.',
      tacticalArt: 'Nghi binh nhử địch · Khóa hai đầu · Hỏa công theo thủy triều.',
      phases: [
        {
          id: 1,
          label: 'Dụ địch',
          timeframe: 'Đêm 19/1',
          headline: 'Nghi binh nhử hạm đội Xiêm rời Trà Tân',
          description: 'Thuyền nhẹ Tây Sơn khiêu chiến rồi giả thua chạy xuôi dòng, kéo toàn bộ quân Xiêm lọt vào bẫy.',
          tacticalNote: 'Đoàn thuyền địch kéo dài nhiều dặm tiến vào khúc sông tử địa.',
        },
        {
          id: 2,
          label: 'Khóa vây',
          timeframe: 'Rạng sáng 20/1',
          headline: 'Bịt kín hai đầu, pháo từ cù lao khai hỏa',
          description: 'Thủy quân từ Rạch Gầm và Xoài Mút lao ra chặn đầu khóa đuôi, đại bác từ cù lao Thới Sơn bắn chéo cánh sẻ.',
          tacticalNote: 'Thủy triều rút xiết khiến thuyền chiến lớn của Xiêm mất lái.',
        },
        {
          id: 3,
          label: 'Hỏa công',
          timeframe: 'Sáng 20/1',
          headline: 'Thiêu rụi chiến thuyền, quét sạch 5 vạn địch',
          description: 'Thuyền hỏa công lao vào đốt cháy hạm đội Xiêm, bộ binh hai bờ truy kích tàn quân.',
          tacticalNote: 'Chiêu Tăng và Nguyễn Ánh bỏ chạy thục mạng về nước.',
        },
      ],
    },
    outcomes: {
      results: [
        'Hơn 4 vạn quân Xiêm bị tiêu diệt; 300 chiến thuyền bị đánh đắm hoặc thu giữ.',
        'Chiêu Tăng chỉ còn vài nghìn tàn quân lội rừng trốn chạy; Nguyễn Ánh lưu vong sang Xiêm.',
      ],
      significance: [
        'Bảo vệ trọn vẹn chủ quyền Nam Bộ, dập tắt tham vọng bành trướng của phong kiến Xiêm.',
        'Khẳng định tài thao lược kiệt xuất của Nguyễn Huệ và tầm vóc dân tộc của phong trào Tây Sơn.',
      ],
      epicQuote: {
        text: 'Từ Rạch Gầm – Xoài Mút, sử Xiêm ghi lại nỗi khiếp sợ nghĩa quân Tây Sơn như cọp.',
        attribution: 'Biên niên sử Tây Sơn',
      },
    },
  },
  {
    id: 'thanh',
    partLabel: 'Phần II · Phương Bắc',
    era: '1788 – 1789',
    title: 'Kháng Chiến Chống Quân Thanh',
    subtitle: 'Cuộc hành quân thần tốc quét sạch 29 vạn quân xâm lược trong 5 ngày Tết Kỷ Dậu.',
    enemySummary: '29 vạn quân Thanh · Tổng đốc Tôn Sĩ Nghị',
    causes: {
      heading: 'Nguyên nhân bùng nổ',
      points: [
        {
          index: '01',
          title: 'Lê Chiêu Thống rước giặc',
          description: 'Thế cùng lực kiệt, vua Lê Chiêu Thống cầu cứu nhà Thanh hòng mượn binh diệt Tây Sơn.',
        },
        {
          index: '02',
          title: 'Nhà Thanh mưu đồ thôn tính',
          description: 'Càn Long sai Tôn Sĩ Nghị dẫn 29 vạn quân vượt biên giới xâm lược Đại Việt (11/1788).',
        },
        {
          index: '03',
          title: 'Thăng Long rơi vào tay giặc',
          description: 'Quân Thanh chiếm đóng kinh thành, cướp bóc và hà hiếp nhân dân tàn bạo.',
        },
      ],
    },
    leadership: {
      chiefName: 'Hoàng đế Quang Trung',
      chiefTitle: 'Nguyễn Huệ · Anh hùng áo vải',
      chiefPortrait: ARTWORK_PLATES.portrait,
      chiefBio:
        'Ngày 22/12/1788, Nguyễn Huệ lên ngôi Hoàng đế Quang Trung tại núi Bân (Huế), tức tốc thân chinh hành quân thần tốc ra Bắc, chia 5 đạo quân đánh úp Thăng Long đúng dịp Tết Nguyên đán.',
      keyQuote:
        'Đánh cho để dài tóc, đánh cho để đen răng. Đánh cho sử tri Nam quốc anh hùng chi hữu chủ!',
      commanders: [
        {
          name: 'Hoàng đế Quang Trung',
          title: 'Tổng tư lệnh',
          role: 'Cầm trung quân công phá Hà Hồi – Ngọc Hồi.',
        },
        {
          name: 'Ngô Thì Nhậm & Ngô Văn Sở',
          title: 'Mưu sĩ · Đại tư mã',
          role: 'Lập phòng tuyến Tam Điệp – Biện Sơn bảo toàn lực lượng.',
        },
        {
          name: 'Đô đốc Long',
          title: 'Mũi kỵ – tượng',
          role: 'Đánh úp đồn Khương Thượng – Đống Đa rạng sáng Mùng 5.',
        },
        {
          name: 'Đô đốc Bảo, Lộc, Tuyết',
          title: 'Các mũi vu hồi',
          role: 'Bao vây Hải Dương, Phượng Nhãn, cắt đường rút sông Hồng.',
        },
      ],
    },
    developments: [
      {
        id: 'thanh-1',
        date: '11/1788',
        phase: 'Đợt 1',
        title: 'Phòng tuyến Tam Điệp – Biện Sơn',
        summary: 'Ngô Thì Nhậm hiến kế rút quân bảo toàn chủ lực, nuôi sự kiêu ngạo của giặc.',
        detail: 'Quân Tây Sơn rút gọn về Ninh Bình – Thanh Hóa, giữ bí mật tuyệt đối.',
      },
      {
        id: 'thanh-2',
        date: '22/12/1788',
        phase: 'Đợt 2',
        title: 'Lên ngôi & Hành quân thần tốc',
        summary: 'Quang Trung xuất quân từ Phú Xuân, vừa đi vừa tuyển binh qua Nghệ An.',
        detail: 'Vượt gần 1.000 km chỉ trong hơn 1 tháng, hội tụ 10 vạn tinh binh.',
      },
      {
        id: 'thanh-3',
        date: 'Đêm 30 Tết',
        phase: 'Đợt 3',
        title: 'Chia 5 đạo quân tổng tiến công',
        summary: 'Hạ đồn tiền tiêu Gián Khẩu, mở đường tiến thẳng về Thăng Long.',
        detail: 'Quang Trung hẹn Mùng 7 Tết sẽ vào thành mở tiệc khao quân.',
      },
      {
        id: 'thanh-4',
        date: 'Mùng 3 – 5 Tết',
        phase: 'Đợt 4',
        title: 'Đại phá Ngọc Hồi – Đống Đa',
        summary: 'Giải phóng Thăng Long sớm hai ngày, quét sạch 29 vạn quân Thanh.',
        detail: 'Tôn Sĩ Nghị bỏ ấn tín tháo chạy qua cầu phao sông Hồng.',
      },
    ],
    decisiveBattle: {
      id: 'ngoc-hoi',
      campaignId: 'thanh',
      sectionIndex: 'Trận Quyết Chiến II',
      name: 'Ngọc Hồi – Đống Đa',
      date: 'Mùng 3 – Mùng 5 Tết Kỷ Dậu (1789)',
      location: 'Cửa ngõ Thăng Long (Hà Nội)',
      subtitle: 'Đỉnh cao nghệ thuật quân sự thần tốc, táo bạo, bất ngờ.',
      artwork: ARTWORK_PLATES.ngocHoi,
      terrainAdvantage: 'Hệ thống đồn lũy liên hoàn Hà Hồi – Ngọc Hồi – Đống Đa án ngữ cửa ngõ kinh thành.',
      tacticalArt: '5 mũi giáp công · Mộc rơm tẩm nước chống hỏa lực · Tượng binh đột kích.',
      phases: [
        {
          id: 1,
          label: 'Hà Hồi',
          timeframe: 'Đêm Mùng 3 Tết',
          headline: 'Bức hàng đồn Hà Hồi không tốn một mũi tên',
          description: 'Quân Tây Sơn bao vây hô vang như hàng vạn người áp sát, khiến quân Thanh khiếp vía mở cửa đầu hàng.',
          tacticalNote: 'Thu toàn bộ lương thực, mở toang đường tiến vào Ngọc Hồi.',
        },
        {
          id: 2,
          label: 'Ngọc Hồi',
          timeframe: 'Mờ sáng Mùng 5',
          headline: 'Mộc rơm tẩm nước & Tượng binh chọc thủng lũy thép',
          description: 'Đội cảm tử ghép ván quấn rơm ướt che đạn đại bác, cùng hơn 100 thớt voi chiến đồng loạt đánh sập đồn Ngọc Hồi.',
          tacticalNote: 'Phòng tuyến mạnh nhất của Tôn Sĩ Nghị sụp đổ hoàn toàn.',
        },
        {
          id: 3,
          label: 'Đống Đa',
          timeframe: 'Trưa Mùng 5 Tết',
          headline: 'Hạ đồn Đống Đa, khải hoàn tiến vào Thăng Long',
          description: 'Đô đốc Long hạ đồn Khương Thượng (Sầm Nghi Đống tự vẫn). Tôn Sĩ Nghị tháo chạy; vua Quang Trung tiến vào kinh thành.',
          tacticalNote: 'Chiến thắng sớm hơn lời hẹn 2 ngày.',
        },
      ],
    },
    outcomes: {
      results: [
        'Chỉ trong 5 ngày Tết, quét sạch 29 vạn quân Thanh, giải phóng hoàn toàn Thăng Long.',
        'Tôn Sĩ Nghị và Lê Chiêu Thống bỏ chạy về Bắc; nhà Thanh buộc phải công nhận triều Quang Trung.',
      ],
      significance: [
        'Bảo vệ vững chắc nền độc lập dân tộc trước đế chế hùng mạnh phương Bắc.',
        'Để lại đỉnh cao nghệ thuật quân sự "thần tốc – bất ngờ" và bản hùng ca bất tử mùa xuân Kỷ Dậu.',
      ],
      epicQuote: {
        text: 'Mà nay áo vải cờ đào, giúp dân dựng nước xiết bao công trình.',
        attribution: 'Ngọc Hân Công Chúa · Ai Tư Vãn',
      },
    },
  },
];

export const COMPARISON_ROWS = [
  {
    criterion: 'Thời gian & Quy mô địch',
    xiem: '1785 · 5 vạn quân Xiêm & 300 chiến thuyền',
    thanh: '1789 · 29 vạn quân Thanh chia 4 đạo',
  },
  {
    criterion: 'Người lãnh đạo',
    xiem: 'Thống soái Nguyễn Huệ & Trương Văn Đa',
    thanh: 'Hoàng đế Quang Trung & các danh tướng Tây Sơn',
  },
  {
    criterion: 'Trận quyết chiến',
    xiem: 'Rạch Gầm – Xoài Mút (sông Tiền)',
    thanh: 'Ngọc Hồi – Đống Đa (cửa ngõ Thăng Long)',
  },
  {
    criterion: 'Nghệ thuật quân sự',
    xiem: 'Nghi binh nhử địch, phục kích thủy triều & hỏa công',
    thanh: 'Hành quân thần tốc, 5 mũi giáp công, mộc rơm & tượng binh',
  },
  {
    criterion: 'Kết quả & Ý nghĩa',
    xiem: 'Tiêu diệt trong 1 đêm · Giữ trọn bờ cõi Nam Bộ',
    thanh: 'Đại thắng trong 5 ngày Tết · Giữ vững độc lập dân tộc',
  },
];

export interface QuizQuestion {
  id: string;
  eraTag: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  funFact: string;
}

export const XIEM_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'xiem-q1',
    eraTag: 'Nguyên nhân · 1784',
    question:
      'Ai đã sang Băng Cốc cầu viện vua Xiêm Rama I, dẫn 5 vạn quân Xiêm vào tàn phá đất Gia Định?',
    options: [
      'Lê Chiêu Thống',
      'Nguyễn Ánh',
      'Tôn Sĩ Nghị',
      'Trương Văn Đa',
    ],
    correctIndex: 1,
    explanation:
      'Sau khi thất trận ở Gia Định, Nguyễn Ánh sang cầu cứu vua Xiêm Rama I. Giữa năm 1784, 5 vạn quân Xiêm tràn vào cướp phá Nam Bộ.',
    funFact: 'Phương Nam (1784): Nguyễn Ánh rước Xiêm · Phương Bắc (1788): Lê Chiêu Thống rước Thanh.',
  },
  {
    id: 'xiem-q2',
    eraTag: 'Chiến thuật · Sông Tiền',
    question:
      'Nguyễn Huệ đã lợi dụng yếu tố tự nhiên nào trên sông Tiền để khiến 300 chiến thuyền Xiêm mất lái?',
    options: [
      'Cơn bão lớn đổ bộ vào cửa biển Cần Giờ',
      'Thủy triều rút mạnh kết hợp cù lao Thới Sơn chia đôi dòng nước',
      'Sương mù dày đặc suốt 3 ngày liền',
      'Thác nước ngầm ở thượng nguồn sông Hậu',
    ],
    correctIndex: 1,
    explanation:
      'Quân Tây Sơn nhử hạm đội Xiêm vào khúc sông dài 7 km đúng lúc thủy triều rút xiết rạng sáng 20/1/1785, kết hợp pháo từ cù lao Thới Sơn khóa chặt hai đầu.',
    funFact: 'Khúc sông từ Rạch Gầm đến Xoài Mút rộng hơn 1 km nhưng cù lao Thới Sơn chia dòng thành hai nhánh hẹp, tạo tử địa tự nhiên.',
  },
  {
    id: 'xiem-q3',
    eraTag: 'Kết quả · 20/1/1785',
    question:
      'Trận quyết chiến Rạch Gầm – Xoài Mút diễn ra trong bao lâu và đạt kết quả vang dội như thế nào?',
    options: [
      'Kéo dài 1 tháng, đẩy lùi một nửa số quân Xiêm',
      'Trong 5 ngày Tết, bắt sống toàn bộ tướng Xiêm',
      'Chỉ trong 1 đêm, tiêu diệt hơn 4 vạn quân Xiêm và 300 chiến thuyền',
      'Đánh cầm cự suốt 1 năm rồi ký hòa ước',
    ],
    correctIndex: 2,
    explanation:
      'Chỉ trong một đêm (19–20/1/1785), nghĩa quân Tây Sơn đã đánh tan 5 vạn quân Xiêm, đốt cháy và đánh đắm 300 chiến thuyền, giữ trọn bờ cõi Nam Bộ.',
    funFact: 'Sử nhà Nguyễn và biên niên sử Xiêm đều thừa nhận quân Xiêm sau trận này sợ quân Tây Sơn như sợ cọp.',
  },
];

export const THANH_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'thanh-q1',
    eraTag: 'Mưu lược · Tam Điệp',
    question:
      'Trước thế mạnh ban đầu của 29 vạn quân Thanh, ai là người hiến kế rút quân về phòng tuyến Tam Điệp – Biện Sơn?',
    options: [
      'Đô đốc Long',
      'Ngô Thì Nhậm',
      'Nguyễn Ánh',
      'Sầm Nghi Đống',
    ],
    correctIndex: 1,
    explanation:
      'Ngô Thì Nhậm hiến kế cho Ngô Văn Sở rút gọn về Tam Điệp – Biện Sơn để bảo toàn chủ lực và làm Tôn Sĩ Nghị chủ quan ăn Tết sớm.',
    funFact: 'Chính Ngô Thì Nhậm sau này cũng phụ trách ngoại giao giúp nhà Thanh phải công nhận triều Tây Sơn.',
  },
  {
    id: 'thanh-q2',
    eraTag: 'Hành quân thần tốc · 1.000 km',
    question:
      'Nghĩa quân Tây Sơn đã dùng cách gì để vượt gần 1.000 km từ Phú Xuân ra Bắc mà quân sĩ vẫn sung sức?',
    options: [
      'Đi hoàn toàn bằng thuyền buồm vượt biển Đông',
      'Cứ 3 người lập 1 tổ: 2 người khiêng võng, 1 người nghỉ luân phiên',
      'Toàn bộ quân đội đều cưỡi ngựa thay phiên ngày đêm',
      'Chỉ huy động quân lính ở Thanh Hóa đánh thẳng ra Bắc',
    ],
    correctIndex: 1,
    explanation:
      'Cách tổ chức “3 người 1 cáng” đi suốt ngày đêm giúp đại quân vừa hành quân thần tốc 40–50 km/ngày vừa luân phiên ăn ngủ trên đường.',
    funFact: 'Nhờ đội hình này, Quang Trung chỉ mất hơn 1 tháng để đưa 10 vạn quân từ Huế vượt ngàn dặm ra Tam Điệp.',
  },
  {
    id: 'thanh-q3',
    eraTag: 'Vũ khí đặc biệt · Ngọc Hồi',
    question:
      'Đội quân cảm tử Tây Sơn dùng trang bị đặc biệt nào để hóa giải hỏa lực đại bác của đồn Ngọc Hồi?',
    options: [
      'Khiên sắt đúc nguyên khối nặng hàng trăm cân',
      'Ván gỗ ghép quấn rơm tẩm nước ướt xếp thành lá chắn di động',
      'Đào hầm ngầm xuyên thẳng vào trung tâm đồn giặc',
      'Dùng khinh khí cầu thả lửa từ trên cao',
    ],
    correctIndex: 1,
    explanation:
      '20 chiến sĩ khiêng một tấm mộc ghép 3 tấm ván quấn rơm ướt che đạn đại bác, mở đường cho hỏa hổ và 100 thớt voi chiến xông thẳng phá lũy.',
    funFact: 'Khi áp sát hàng rào, đội cảm tử buông mộc gỗ, tung ống phun lửa hỏa hổ và rút đoản đao giáp lá cà khiến quân Thanh tan vỡ.',
  },
  {
    id: 'thanh-q4',
    eraTag: 'Khải hoàn Thăng Long · 1789',
    question:
      'Vua Quang Trung hẹn Mùng 7 Tết sẽ vào Thăng Long mở tiệc khao quân, nhưng thực tế chiến thắng đã đến vào lúc nào?',
    options: [
      'Đúng đêm Giao thừa 30 Tết Kỷ Dậu',
      'Chiều Mùng 10 tháng Giêng',
      'Trưa Mùng 5 Tết Kỷ Dậu — sớm hơn lời hẹn 2 ngày',
      'Sáng Rằm tháng Giêng năm 1789',
    ],
    correctIndex: 2,
    explanation:
      'Chỉ trong 5 ngày Tết Kỷ Dậu, quân Tây Sơn hạ liên tiếp Hà Hồi, Ngọc Hồi, Đống Đa và tiến vào Thăng Long trưa Mùng 5 Tết — sớm hơn dự kiến 2 ngày.',
    funFact: 'Trên đường tiến vào Thăng Long trưa Mùng 5, chiến bào đỏ của vua Quang Trung đã sạm đen vì khói thuốc súng.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  ...XIEM_QUIZ_QUESTIONS,
  ...THANH_QUIZ_QUESTIONS,
];

export interface BattleHotspot {
  id: string;
  label: string;
  tag: string;
  phaseHint: number;
  x: number;
  y: number;
  title: string;
  detail: string;
  surpriseFact: string;
}

export const RACH_GAM_HOTSPOTS: BattleHotspot[] = [
  {
    id: 'tra-tan',
    label: 'Trà Tân',
    tag: 'Đại bản doanh Xiêm',
    phaseHint: 1,
    x: 72,
    y: 154,
    title: 'Đồn Trà Tân — 300 chiến thuyền Xiêm xuất kích',
    detail:
      'Tướng Xiêm Chiêu Tăng đóng đại quân tại Trà Tân. Bị thuyền nhẹ Tây Sơn khiêu chiến rồi giả thua bỏ chạy, quân Xiêm trúng kế dốc toàn bộ hạm đội đuổi theo.',
    surpriseFact: 'Chính sự kiêu ngạo sau khi chiếm nửa vùng Gia Định khiến tướng Xiêm không hề cho thám báo dò hai bên bờ lau sậy.',
  },
  {
    id: 'rach-gam-pin',
    label: 'Rạch Gầm',
    tag: 'Gọng kìm chặn đầu',
    phaseHint: 2,
    x: 217,
    y: 112,
    title: 'Vàm Rạch Gầm — Mũi khóa đầu hạm đội địch',
    detail:
      'Thủy quân Tây Sơn giấu sẵn hàng trăm thuyền nhẹ trong con rạch rậm rạp. Khi thuyền Xiêm vừa lọt vào, quân ta lao ra bịt kín đường tiến về Mỹ Tho.',
    surpriseFact: 'Thuyền Tây Sơn nhỏ gọn, cơ động cao nên dễ dàng luồn lách giữa lúc chiến thuyền to nặng của Xiêm xoay trở khó khăn.',
  },
  {
    id: 'thoi-son',
    label: 'Cù lao Thới Sơn',
    tag: 'Pháo đài ngầm',
    phaseHint: 2,
    x: 330,
    y: 184,
    title: 'Cù lao Thới Sơn — Pháo binh giấu trong rặng cây',
    detail:
      'Nguyễn Huệ cho đặt đại bác ngụy trang kín đáo trên cù lao giữa sông, bắn thẳng vào sườn đoàn thuyền Xiêm từ cự ly gần khi thủy triều rút xiết.',
    surpriseFact: 'Cù lao chia sông Tiền thành hai luồng hẹp, biến cả khúc sông 7 km thành một hành lang hỏa lực không lối thoát.',
  },
  {
    id: 'xoai-mut-pin',
    label: 'Xoài Mút',
    tag: 'Gọng kìm khóa đuôi',
    phaseHint: 2,
    x: 446,
    y: 108,
    title: 'Vàm Xoài Mút — Chặt đứt đường rút lui',
    detail:
      'Cùng lúc với mũi Rạch Gầm, thủy binh từ Xoài Mút đánh úp khóa chặt đầu kia khúc sông, không cho bất kỳ chiến thuyền Xiêm nào thoát ra biển.',
    surpriseFact: 'Phối hợp hai gọng kìm cách nhau 7 km trong đêm tối đòi hỏi hiệu lệnh pháo và trống trận chính xác từng khắc.',
  },
  {
    id: 'hoa-cong-center',
    label: 'Điểm Hỏa Công',
    tag: 'Cú đánh kết liễu',
    phaseHint: 3,
    x: 330,
    y: 148,
    title: 'Biển lửa sông Tiền — Thiêu rụi 300 chiến thuyền',
    detail:
      'Thuyền hỏa công chất đầy củi khô, nhựa thông lao thẳng vào đám thuyền Xiêm đang ùn ứ theo nước triều rút, biến mặt sông thành biển lửa.',
    surpriseFact: 'Hơn 4 vạn quân Xiêm tan rã chỉ trong 1 đêm; Chiêu Tăng và Nguyễn Ánh phải bỏ thuyền chạy bộ xuyên rừng về Xiêm.',
  },
];

export const NGOC_HOI_HOTSPOTS: BattleHotspot[] = [
  {
    id: 'tam-diep',
    label: 'Tam Điệp',
    tag: 'Bàn đạp xuất quân',
    phaseHint: 1,
    x: 303,
    y: 308,
    title: 'Tam Điệp – Biện Sơn — Nơi hội tụ 10 vạn tinh binh',
    detail:
      'Từ đây đêm 30 Tết, Quang Trung chia đại quân làm 5 mũi thần tốc tiến thẳng ra Thăng Long theo thế gọng kìm bất ngờ.',
    surpriseFact: 'Nhờ kế rút lui chiến lược của Ngô Thì Nhậm, quân Tây Sơn giữ trọn lực lượng trong khi Tôn Sĩ Nghị mải ăn Tết.',
  },
  {
    id: 'ha-hoi',
    label: 'Đồn Hà Hồi',
    tag: 'Bức hàng không tốn tên',
    phaseHint: 1,
    x: 330,
    y: 240,
    title: 'Đồn Hà Hồi — Tiếng loa vạn quân trong đêm Mùng 3',
    detail:
      'Quân Tây Sơn bí mật bao vây tứ phía lúc nửa đêm, chia toán thay nhau hô vang “đầu hàng thì tha chết”, khiến quân Thanh tưởng có hàng chục vạn quân áp sát.',
    surpriseFact: 'Toàn bộ đồn Hà Hồi mở cửa đầu hàng không mất một mũi tên; ta thu sạch lương thực và vũ khí.',
  },
  {
    id: 'ngoc-hoi-pin',
    label: 'Đồn Ngọc Hồi',
    tag: 'Lũy thép cửa ngõ',
    phaseHint: 2,
    x: 355,
    y: 168,
    title: 'Đồn Ngọc Hồi — Mộc rơm tẩm nước & 100 Voi chiến',
    detail:
      'Sáng Mùng 5, 20 chiến sĩ khiêng một tấm mộc ván quấn rơm ướt che đạn đại bác, cùng hơn 100 voi chiến và ống phun lửa hỏa hổ san phẳng phòng tuyến mạnh nhất.',
    surpriseFact: 'Quân Thanh bắn đại bác liên hồi nhưng đạn găm vào rơm ướt đều tắt ngấm, mở đường cho quân ta áp sát phá thành.',
  },
  {
    id: 'dong-da-pin',
    label: 'Đồn Đống Đa',
    tag: 'Mũi đánh úp bất ngờ',
    phaseHint: 3,
    x: 250,
    y: 96,
    title: 'Khương Thượng – Đống Đa — Mũi kỵ tượng của Đô đốc Long',
    detail:
      'Rạng sáng Mùng 5 Tết, Đô đốc Long bất ngờ đánh thẳng vào sườn Tây kinh thành, đốt cháy doanh trại khiến tướng Sầm Nghi Đống thắt cổ tự vẫn.',
    surpriseFact: 'Mũi vu hồi Đống Đa cắt đứt thế ỷ dốc của quân Thanh, mở toang cửa Tây cho đại quân tiến vào Thăng Long.',
  },
  {
    id: 'cau-phao',
    label: 'Cầu phao Sông Hồng',
    tag: 'Đường rút sụp đổ',
    phaseHint: 3,
    x: 472,
    y: 54,
    title: 'Thăng Long & Cầu phao Sông Hồng — Cuộc tháo chạy kinh hoàng',
    detail:
      'Nghe tin Ngọc Hồi và Đống Đa thất thủ, Tôn Sĩ Nghị không kịp đóng yên ngựa, bỏ lại ấn tín vượt cầu phao chạy về Bắc; cầu đứt khiến hàng vạn quân Thanh rơi xuống sông.',
    surpriseFact: 'Trưa Mùng 5 Tết Kỷ Dậu, vua Quang Trung trong chiếc áo bào sạm khói súng tiến vào Thăng Long — sớm hơn lời hẹn 2 ngày.',
  },
];

export interface CommanderChallengeOption {
  id: string;
  label: string;
  isOptimal: boolean;
  verdictTitle: string;
  outcome: string;
  mapActionPhase: number;
}

export interface CommanderChallenge {
  prompt: string;
  situation: string;
  options: CommanderChallengeOption[];
}

export const COMMANDER_CHALLENGES: Record<'rach-gam' | 'ngoc-hoi', CommanderChallenge> = {
  'rach-gam': {
    prompt: 'Bạn đang cầm quyền Tổng chỉ huy tại sông Tiền. 300 chiến thuyền Xiêm hùng hổ kéo tới!',
    situation: 'Địch đông gấp 2,5 lần và thuyền rất lớn. Bạn chọn mệnh lệnh nào?',
    options: [
      {
        id: 'rg-a',
        label: 'Dàn thuyền đánh giáp lá cà trực diện giữa ban ngày',
        isOptimal: false,
        verdictTitle: 'Nguy hiểm! Mất lợi thế trước chiến thuyền lớn',
        outcome:
          'Thuyền Xiêm to cao và đông gấp 2,5 lần. Đánh trực diện giữa sông rộng sẽ khiến quân ta chịu hỏa lực áp đảo.',
        mapActionPhase: 1,
      },
      {
        id: 'rg-b',
        label: 'Giả thua nhử vào khúc sông 7 km, đợi triều rút khóa 2 đầu & phóng hỏa công!',
        isOptimal: true,
        verdictTitle: 'Tuyệt đỉnh mưu lược! Toàn thắng chỉ trong 1 đêm!',
        outcome:
          'Chính xác tuyệt đối! Khi nước triều rút xiết rạng sáng 20/1, thuyền Xiêm mất lái đâm vào nhau. Pháo cù lao Thới Sơn và thuyền lửa Tây Sơn thiêu rụi 300 chiến thuyền!',
        mapActionPhase: 3,
      },
      {
        id: 'rg-c',
        label: 'Rút hẳn lên núi cố thủ chờ hết mùa khô mới đánh',
        isOptimal: false,
        verdictTitle: 'Bỏ ngỏ Gia Định! Giặc sẽ cướp phá khắp Nam Bộ',
        outcome:
          'Nếu rút lên núi, thủy quân Xiêm sẽ tự do kiểm soát toàn bộ sông Cửu Long và uy hiếp hậu phương.',
        mapActionPhase: 1,
      },
    ],
  },
  'ngoc-hoi': {
    prompt: 'Đồn Ngọc Hồi dựng rào chông dày đặc, đại bác bắn ra như mưa chặn đường vào Thăng Long!',
    situation: 'Làm sao đưa quân cảm tử vượt qua hỏa lực đại bác lúc mờ sáng Mùng 5?',
    options: [
      {
        id: 'nh-a',
        label: 'Dừng lại bao vây, chờ qua Rằm tháng Giêng địch mệt mới đánh',
        isOptimal: false,
        verdictTitle: 'Mất yếu tố bất ngờ! Viện binh Thanh sẽ kịp kéo tới',
        outcome:
          'Càng kéo dài, Tôn Sĩ Nghị càng kịp tập hợp 29 vạn quân từ các đồn xung quanh về phản công.',
        mapActionPhase: 1,
      },
      {
        id: 'nh-b',
        label: 'Ghép ván quấn rơm tẩm nước che đạn, kết hợp hỏa hổ & 100 voi chiến xung phong!',
        isOptimal: true,
        verdictTitle: 'Thần tốc phá lũy! Giải phóng Thăng Long ngay trưa Mùng 5!',
        outcome:
          'Chính xác! Lá chắn rơm ướt dập tắt đạn lửa, tạo bức tường di động cho hỏa hổ và tượng binh đạp đổ đồn Ngọc Hồi, khiến cầu phao sông Hồng vỡ trận!',
        mapActionPhase: 3,
      },
      {
        id: 'nh-c',
        label: 'Cho bộ binh tay không xông thẳng dưới làn đạn đại bác',
        isOptimal: false,
        verdictTitle: 'Tổn thất nặng nề trước hỏa lực tầm xa!',
        outcome:
          'Nếu không có lá chắn di động che đạn, quân xung kích rất khó vượt qua bãi chông sắt và hỏa lực dày đặc.',
        mapActionPhase: 2,
      },
    ],
  },
};


export interface MilitarySecretCard {
  id: string;
  code: string;
  title: string;
  hook: string;
  secret: string;
  fact: string;
}

export const MILITARY_SECRETS: MilitarySecretCard[] = [
  {
    id: 'secret-1',
    code: 'MẬT MÃ 01 · TỐC ĐỘ',
    title: '“3 Người 1 Cáng” Hành Quân Xuyên Đêm',
    hook: 'Làm sao đi bộ 1.000 km trong hơn 1 tháng mà vẫn đánh thắng ngay lập tức?',
    secret:
      'Mỗi tiểu đội 3 người thay nhau 2 người khiêng 1 người nằm võng ngủ, đổi ca liên tục không nghỉ chân, kết hợp tuyển thêm tinh binh ngay dọc Nghệ An – Thanh Hóa.',
    fact: 'Tốc độ hành quân đạt 40–50 km/ngày — kỷ lục quân sự thế giới thế kỷ XVIII.',
  },
  {
    id: 'secret-2',
    code: 'MẬT MÃ 02 · LÁ CHẮN',
    title: 'Mộc Rơm Tẩm Nước Chống Đại Bác',
    hook: 'Vũ khí thô sơ từ rơm đồng quê nhưng hóa giải được hỏa lực tối tân nhà Thanh?',
    secret:
      'Ba tấm ván gỗ ghép lại, bọc ngoài bằng rơm rạ nhúng ướt sũng nước. Khi 20 chiến sĩ khiêng tiến sát lũy Ngọc Hồi, đạn lửa và tên tẩm dầu của địch lập tức bị dập tắt.',
    fact: 'Khi áp sát tầm gần, chiến sĩ buông mộc rút đoản đao giáp lá cà khiến quân Thanh trở tay không kịp.',
  },
  {
    id: 'secret-3',
    code: 'MẬT MÃ 03 · ĐỊA LỢI',
    title: 'Bẫy Thủy Triều Sông Tiền 7 Cây Số',
    hook: 'Vì sao đại quân Xiêm 5 vạn người không kịp quay đầu khi lọt vào Rạch Gầm – Xoài Mút?',
    secret:
      'Nguyễn Huệ tính chuẩn giờ con nước rút rạng sáng 20/1. Chiến thuyền Xiêm nặng nề bị dòng nước xiết ép dồn cục, pháo đặt trên cù lao Thới Sơn bắn thẳng vào sườn.',
    fact: '300 chiến thuyền bị đánh đắm hoặc thiêu rụi; sử Xiêm thừa nhận đây là thất bại thảm khốc nhất.',
  },
];

export const COMMANDER_ANECDOTES: Record<string, { badge: string; detail: string }> = {
  'Nguyễn Huệ': {
    badge: 'Thiên tài thủy chiến',
    detail:
      'Trực tiếp chèo thuyền nhẹ khảo sát từng khúc lạch nhỏ ven sông Tiền và cù lao Thới Sơn trước khi nổ súng, chọn đúng 7 km sông hẹp làm tử địa.',
  },
  'Trương Văn Đa': {
    badge: 'Giữ vững thế trận Nam Bộ',
    detail:
      'Dũng cảm lui binh về Mỹ Tho tránh mũi nhọn 5 vạn quân Xiêm, bảo toàn lực lượng suốt nhiều tháng để kịp hợp binh cùng đại quân từ Quy Nhơn vào.',
  },
  'Hoàng đế Quang Trung': {
    badge: 'Áo bào sạm khói súng',
    detail:
      'Khi tiến vào Thăng Long trưa Mùng 5 Tết, chiếc áo bào đỏ của nhà vua đã sạm đen vì khói thuốc súng giữa trận địa Ngọc Hồi.',
  },
  'Ngô Thì Nhậm & Ngô Văn Sở': {
    badge: 'Kế lui binh Tam Điệp',
    detail:
      'Rút toàn bộ quân về phòng tuyến Tam Điệp – Biện Sơn giúp giữ trọn binh lực và khiến Tôn Sĩ Nghị kiêu căng ăn Tết sớm, mất hẳn cảnh giác.',
  },
  'Đô đốc Long': {
    badge: 'Mũi đột kích sấm sét',
    detail:
      'Chỉ huy mũi kỵ – tượng bất ngờ tập kích đồn Khương Thượng – Đống Đa ngay rạng sáng Mùng 5 Tết, buộc tướng Sầm Nghi Đống phải tự vẫn.',
  },
  'Đô đốc Bảo, Lộc, Tuyết': {
    badge: 'Khóa chặt đường rút quân Thanh',
    detail:
      'Các cánh quân thủy bộ chia lửa cắt đứt cầu phao sông Hồng và chặn đường rút lên Lạng Sơn, Hải Dương khiến đại quân Thanh tan vỡ hoàn toàn.',
  },
};

export interface TacticalWeaponItem {
  name: string;
  role: string;
  impact: string;
}

export const RACH_GAM_FORCES = {
  xiemLabel: 'Liên quân Xiêm – Nguyễn Ánh',
  xiemCount: '50.000 quân · 300 chiến thuyền',
  xiemPercent: 72,
  taySonLabel: 'Nghĩa quân Tây Sơn',
  taySonCount: '20.000 tinh binh · Địa lợi sông Tiền',
  taySonPercent: 28,
  weapons: [
    {
      name: 'Thuyền hỏa công cảm tử',
      role: 'Chở đầy củi khô, nhựa thông lao thẳng vào đội hình thuyền lớn của Xiêm',
      impact: 'Thiêu rụi toàn bộ hạm đội trong biển lửa rạng sáng 20/1',
    },
    {
      name: 'Pháo đài cù lao Thới Sơn',
      role: 'Đại bác giấu kín sau rặng cây cù lao bắn chéo cánh sẻ hai luồng nước',
      impact: 'Không cho chiến thuyền Xiêm tản ra hai bên bờ sông',
    },
  ] as TacticalWeaponItem[],
};

export const NGOC_HOI_FORCES = {
  qingLabel: 'Đại quân xâm lược nhà Thanh',
  qingCount: '290.000 quân · Đồn lũy liên hoàn',
  qingPercent: 74,
  taySonLabel: 'Đại quân Quang Trung',
  taySonCount: '100.000 tinh binh · 5 mũi thần tốc',
  taySonPercent: 26,
  weapons: [
    {
      name: 'Mộc rơm tẩm nước',
      role: 'Ghép 3 tấm ván quấn rơm ướt che đạn đại bác, 20 người khiêng một lá chắn',
      impact: 'Vô hiệu hóa hỏa lực súng thần công tại tuyến đầu Ngọc Hồi',
    },
    {
      name: 'Hỏa hổ (ống phun lửa)',
      role: 'Vũ khí phun lửa tầm gần gây cháy lớn và hoang mang cực độ trong đồn giặc',
      impact: 'Phá vỡ hàng rào chông sắt và đội hình kỵ binh Thanh',
    },
    {
      name: 'Đội Tượng binh 100 thớt',
      role: 'Voi chiến bọc giáp đồng loạt xung phong đạp đổ lũy tre, lũy đất',
      impact: 'Chọc thủng phòng tuyến vững chắc nhất của Tôn Sĩ Nghị',
    },
  ] as TacticalWeaponItem[],
};

