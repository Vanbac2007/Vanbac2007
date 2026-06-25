import { StoryPreset } from './types';

export const VI_PRESETS: StoryPreset[] = [
  {
    id: 'rabbit',
    title: 'Chú Thỏ Thông Minh',
    icon: '🐰',
    summary: 'Bài học về sự nhanh trí và tự bảo vệ bản thân trước nguy hiểm.',
    scenes: [
      {
        text: 'Ngày xửa ngày xưa, trong một khu rừng xanh mát, có một chú thỏ con lông trắng tinh nghịch tên là Bông.',
        imagePrompt: 'Một chú thỏ trắng dễ thương mắt tròn xòe đang chạy nhảy vui đùa giữa thảm cỏ hoa rực rỡ.',
        animationType: 'bounce',
        characterPos: 'left-1/4 bottom-12',
        bgColor: 'bg-emerald-50/70 border-emerald-200'
      },
      {
        text: 'Một hôm, khi đang hái hoa, Bông gặp một chú sói xám hung dữ đang rình rập sau bụi cây lớn.',
        imagePrompt: 'Chú sói xám to lớn tai vểnh răng khểnh hé lộ cười tinh quái núp sau lùm cây lá xanh rì.',
        animationType: 'slide',
        characterPos: 'right-1/4 bottom-12',
        bgColor: 'bg-amber-50/70 border-amber-200'
      },
      {
        text: 'Thay vì sợ hãi khóc lóc, Bông nhanh trí nói: "Bác Sói ơi, cháu nghe nói bác chạy nhanh nhất rừng, bác có thể chỉ cháu cách chạy nhanh thế không?"',
        imagePrompt: 'Thỏ con đứng khoanh tay lễ phép ngước nhìn chú sói với nụ cười tự tin đáng yêu.',
        animationType: 'float',
        characterPos: 'left-1/3 bottom-12',
        bgColor: 'bg-sky-50/70 border-sky-200'
      },
      {
        text: 'Sói xám hí hửng tự đắc biểu diễn chạy thật xa. Chỉ chờ có thế, Bông lập tức chạy ngược lại về phía bác gấu thông thái để tìm sự trợ giúp.',
        imagePrompt: 'Thỏ con thông minh chạy vút đi đầy năng lượng hướng về ngôi nhà gỗ ấm áp của bác gấu.',
        animationType: 'zoom',
        characterPos: 'left-1/2 bottom-12',
        bgColor: 'bg-purple-50/70 border-purple-200'
      }
    ],
    quiz: {
      question: 'Khi gặp chú sói hung dữ, bạn thỏ Bông đã làm gì?',
      options: [
        'Khóc lóc van xin sói tha mạng',
        'Nhanh trí khen ngợi sói để dụ sói chạy đi xa rồi chạy thoát',
        'Đứng im không làm gì cả',
        'Rủ sói cùng đi hái hoa lồng đèn'
      ],
      correctIndex: 1,
      explanation: 'Bạn Bông đã rất nhanh trí giữ bình tĩnh, dùng lời khen ngợi để đánh lạc hướng sói rồi nhanh chân chạy thoát tìm sự giúp đỡ!'
    }
  },
  {
    id: 'clouds',
    title: 'Vì Sao Mây Lại Bay?',
    icon: '☁️',
    summary: 'Giải thích hiện tượng khoa học tự nhiên một cách dễ thương, dễ hiểu.',
    scenes: [
      {
        text: 'Xin chào các bạn nhỏ! Các bạn có từng tự hỏi những đám mây bồng bềnh trên bầu trời được làm từ gì không?',
        imagePrompt: 'Những đám mây trắng tinh khôi hình chú gấu và chú mèo đang trôi lững lờ trên nền trời xanh thẳm.',
        animationType: 'float',
        characterPos: 'left-1/3 bottom-12',
        bgColor: 'bg-sky-50/70 border-sky-200'
      },
      {
        text: 'Khi ông mặt trời chiếu những tia nắng ấm áp xuống mặt đất, nước ở sông, hồ sẽ bốc hơi biến thành những hạt hơi nước tí hon.',
        imagePrompt: 'Những hạt nước lấp lánh cười vui vẻ đang bay nhẹ nhàng từ mặt hồ xanh mát lên trời cao.',
        animationType: 'slide',
        characterPos: 'left-1/2 bottom-12',
        bgColor: 'bg-amber-50/70 border-amber-200'
      },
      {
        text: 'Lên cao gặp lạnh, các hạt nước tí hon ôm chầm lấy nhau, kết lại thành những đám mây to lớn mềm mại như kẹo bông gòn.',
        imagePrompt: 'Hàng ngàn hạt nước nhỏ xíu dễ thương ôm nhau tạo thành một đám mây lớn trắng muốt cười tươi.',
        animationType: 'zoom',
        characterPos: 'right-1/4 bottom-12',
        bgColor: 'bg-indigo-50/70 border-indigo-200'
      },
      {
        text: 'Nhờ có gió thổi rì rào đẩy đi, những đám mây cứ thế du ngoạn khắp bầu trời xanh, mang bóng mát đi muôn nơi đấy!',
        imagePrompt: 'Thần Gió má hồng đáng yêu đang thổi nhẹ dòng khí mát đưa đám mây bay đi vui vẻ.',
        animationType: 'bounce',
        characterPos: 'left-1/4 bottom-12',
        bgColor: 'bg-emerald-50/70 border-emerald-200'
      }
    ],
    quiz: {
      question: 'Những đám mây xinh đẹp trên bầu trời được tạo ra từ đâu?',
      options: [
        'Từ những sợi len trắng của bà',
        'Từ những hạt khói của bếp lửa',
        'Từ hơi nước bốc lên từ sông hồ kết tụ lại ở trên cao',
        'Từ những chiếc kẹo bông gòn khổng lồ'
      ],
      correctIndex: 2,
      explanation: 'Nước từ sông hồ bốc hơi lên cao gặp lạnh kết tụ thành vô số hạt nước nhỏ tạo nên mây bồng bềnh!'
    }
  },
  {
    id: 'banhchung',
    title: 'Sự Tích Bánh Chưng Bánh Giầy',
    icon: '🌾',
    summary: 'Bài học lịch sử văn hóa ý nghĩa về lòng hiếu thảo và quý trọng hạt lúa.',
    scenes: [
      {
        text: 'Vào đời Vua Hùng Vương thứ sáu, nhà vua muốn truyền ngôi cho người con nào dâng lên lễ vật cúng tổ tiên ý nghĩa nhất.',
        imagePrompt: 'Vua Hùng uy nghiêm râu dài hiền từ ngồi trên ngai vàng đang truyền lệnh cho các hoàng tử trẻ tuổi.',
        animationType: 'float',
        characterPos: 'left-1/3 bottom-12',
        bgColor: 'bg-amber-50/70 border-amber-200'
      },
      {
        text: 'Trong khi các anh đi tìm sản vật quý hiếm, hoàng tử thứ mười tám là Lang Liêu nhà nghèo, chăm chỉ trồng lúa gạo lại băn khoăn lo lắng.',
        imagePrompt: 'Lang Liêu chăm chỉ mặc áo vải gieo mạ trên đồng ruộng lúa xanh ngát, gương mặt suy tư hiền hậu.',
        animationType: 'slide',
        characterPos: 'left-1/2 bottom-12',
        bgColor: 'bg-emerald-50/70 border-emerald-200'
      },
      {
        text: 'Được thần nhân báo mộng, Lang Liêu lấy hạt gạo nếp dẻo thơm làm ra bánh chưng vuông tượng trưng cho Đất, bánh giầy tròn tượng trưng cho Trời.',
        imagePrompt: 'Chiếc bánh chưng xanh vuông vắn buộc lạt giang và chiếc bánh giầy trắng tròn trịa tỏa hương thơm ngát.',
        animationType: 'zoom',
        characterPos: 'right-1/4 bottom-12',
        bgColor: 'bg-rose-50/70 border-rose-200'
      },
      {
        text: 'Lễ vật giản dị nhưng đầy lòng hiếu kính và tôn vinh nghề nông đã được vua cha khen ngợi, Lang Liêu được truyền ngôi báu.',
        imagePrompt: 'Lang Liêu được vua cha trao vương miện kế vị giữa tiếng reo hò vui mừng của muôn dân.',
        animationType: 'bounce',
        characterPos: 'left-1/4 bottom-12',
        bgColor: 'bg-purple-50/70 border-purple-200'
      }
    ],
    quiz: {
      question: 'Bánh chưng hình vuông tượng trưng cho điều gì trong quan niệm xưa?',
      options: [
        'Tượng trưng cho Mặt Trăng tỏa sáng',
        'Tượng trưng cho Đất màu mỡ nuôi dưỡng vạn vật',
        'Tượng trưng cho Trời cao bao la',
        'Tượng trưng cho ao hồ mát lành'
      ],
      correctIndex: 1,
      explanation: 'Bánh chưng hình vuông màu xanh lá tượng trưng cho Đất, còn bánh giầy hình tròn màu trắng tượng trưng cho Trời!'
    }
  }
];

export const EN_PRESETS: StoryPreset[] = [
  {
    id: 'rabbit',
    title: 'The Smart Little Rabbit',
    icon: '🐰',
    summary: 'A lesson in quick wit and self-protection in times of danger.',
    scenes: [
      {
        text: 'Once upon a time, in a lush green forest, lived a playful little white rabbit named Fluffy.',
        imagePrompt: 'A cute white rabbit with big round eyes jumping happily in a flower field.',
        animationType: 'bounce',
        characterPos: 'left-1/4 bottom-12',
        bgColor: 'bg-emerald-50/70 border-emerald-200'
      },
      {
        text: 'One day, while picking flowers, Fluffy encountered a big fierce gray wolf lurking behind a bush.',
        imagePrompt: 'A large gray wolf with sharp teeth grinning slyly from behind green leaves.',
        animationType: 'slide',
        characterPos: 'right-1/4 bottom-12',
        bgColor: 'bg-amber-50/70 border-amber-200'
      },
      {
        text: 'Instead of crying, Fluffy calmly said: "Mr. Wolf, I heard you are the fastest runner. Can you show me how you run?"',
        imagePrompt: 'The little rabbit confidently looking up at the wolf with a clever polite smile.',
        animationType: 'float',
        characterPos: 'left-1/3 bottom-12',
        bgColor: 'bg-sky-50/70 border-sky-200'
      },
      {
        text: 'The vain wolf eagerly ran far away to show off. Instantly, Fluffy ran the other way toward the wise bear for help.',
        imagePrompt: 'The clever little rabbit running fast towards a cozy wooden cottage in the woods.',
        animationType: 'zoom',
        characterPos: 'left-1/2 bottom-12',
        bgColor: 'bg-purple-50/70 border-purple-200'
      }
    ],
    quiz: {
      question: 'What did Fluffy do when she met the fierce wolf?',
      options: [
        'Cried and begged the wolf to spare her',
        'Cleverly praised the wolf to distract him, then ran away to get help',
        'Stood still and did nothing at all',
        'Invited the wolf to pick wildflowers together'
      ],
      correctIndex: 1,
      explanation: 'Fluffy stayed calm, praised the wolf to distract his attention, and safely escaped to find help!'
    }
  },
  {
    id: 'clouds',
    title: 'Why Do Clouds Float?',
    icon: '☁️',
    summary: 'Explaining natural scientific phenomena in a cute, easy-to-understand way.',
    scenes: [
      {
        text: 'Hello little friends! Have you ever wondered what those fluffy clouds in the blue sky are made of?',
        imagePrompt: 'Fluffy white clouds shaped like bears and cats floating in a deep blue sky.',
        animationType: 'float',
        characterPos: 'left-1/3 bottom-12',
        bgColor: 'bg-sky-50/70 border-sky-200'
      },
      {
        text: 'When the warm sun shines down, water in rivers and lakes evaporates into tiny, invisible vapor droplets.',
        imagePrompt: 'Shiny little water droplets smiling happily as they float up from a cool blue lake.',
        animationType: 'slide',
        characterPos: 'left-1/2 bottom-12',
        bgColor: 'bg-amber-50/70 border-amber-200'
      },
      {
        text: 'High up in the cold air, these tiny droplets hug each other tightly, clustering into soft white clouds like cotton candy.',
        imagePrompt: 'Thousand cute tiny droplets hugging to form a large happy smiling cloud.',
        animationType: 'zoom',
        characterPos: 'right-1/4 bottom-12',
        bgColor: 'bg-indigo-50/70 border-indigo-200'
      },
      {
        text: 'Pushed gently by the whispering breeze, these clouds travel across the blue sky, bringing cool shade to the earth below!',
        imagePrompt: 'A cute pink-cheeked Wind god blowing a cool air draft to guide the cloud.',
        animationType: 'bounce',
        characterPos: 'left-1/4 bottom-12',
        bgColor: 'bg-emerald-50/70 border-emerald-200'
      }
    ],
    quiz: {
      question: 'Where do the beautiful clouds in the sky come from?',
      options: [
        'From grandmother’s white knitting yarn',
        'From smoke coming from wood-fired ovens',
        'From evaporated water vapor that condenses high up in the air',
        'From giant sweet cotton candies'
      ],
      correctIndex: 2,
      explanation: 'Water vapor rises from river surfaces, cools down, and clumps together to form fluffy clouds!'
    }
  },
  {
    id: 'banhchung',
    title: 'The Legend of Banh Chung',
    icon: '🌾',
    summary: 'A meaningful cultural lesson about filial piety and appreciating rice grains.',
    scenes: [
      {
        text: 'During the 6th Hung King reign, the king wished to hand down the throne to whichever prince brought the most meaningful offering to ancestors.',
        imagePrompt: 'The majestic wise King with a long white beard on his golden throne advising his young princes.',
        animationType: 'float',
        characterPos: 'left-1/3 bottom-12',
        bgColor: 'bg-amber-50/70 border-amber-200'
      },
      {
        text: 'While other brothers searched for rare delicacies, Lang Liêu, the 18th prince who lived a simple farming life, felt deeply worried.',
        imagePrompt: 'Lang Liêu farming hardworking on rice fields, with soft humble expressions.',
        animationType: 'slide',
        characterPos: 'left-1/2 bottom-12',
        bgColor: 'bg-emerald-50/70 border-emerald-200'
      },
      {
        text: 'Inspired by a deity in his dream, Lang Liêu used delicious sticky rice to make a square cake (Banh Chung) representing Earth, and a round cake (Banh Giay) representing Sky.',
        imagePrompt: 'A beautiful green square cake wrapped with bamboo strips and a snowy round rice cake emitting rich aroma.',
        animationType: 'zoom',
        characterPos: 'right-1/4 bottom-12',
        bgColor: 'bg-rose-50/70 border-rose-200'
      },
      {
        text: 'The simple yet profoundly respectful offering honoring agriculture won the King’s heart, and Lang Liêu was crowned the next king.',
        imagePrompt: 'Lang Liêu receiving the crown from his father amidst joyful cheers of all people.',
        animationType: 'bounce',
        characterPos: 'left-1/4 bottom-12',
        bgColor: 'bg-purple-50/70 border-purple-200'
      }
    ],
    quiz: {
      question: 'What does the square cake (Banh Chung) represent?',
      options: [
        'The shining full moon',
        'The fertile Earth that nourishes all life',
        'The infinite vast sky',
        'A cool crystal clear lake'
      ],
      correctIndex: 1,
      explanation: 'The green square Banh Chung represents Earth, while the round white Banh Giay represents the Sky!'
    }
  }
];
