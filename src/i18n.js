import { createContext, useContext } from 'react';

// UI strings. Content strings live in constants.js as { en, vi } pairs.
export const ui = {
  en: {
    resume: 'Resume',
    role: 'Fullstack Engineer',
    hi: "Hi, I'm",
    heroLine1: 'Fullstack Engineer: Web, Mobile, AI.',
    heroLine2: 'I build web apps, backends and mobile apps with AI features.',
    introSub: 'Introduction',
    introTitle: 'Overview.',
    intro:
      'I am Dang Xuan Tung (Alex), a Fullstack Engineer based in Hanoi, Vietnam, with 6+ years in software, starting in mobile. I build web apps with Next.js, backend services with NestJS, Go and FastAPI, and mobile apps with Flutter, React Native, Swift and Kotlin. I add LLM features such as streaming chat, structured extraction and MCP tools. My work covers credit information (KCI Connect), data exchange (VNDT), fintech (9Pay, Loa TingTing), crypto trading (XBIT), AI language learning (Noidi) and exam preparation (CertEdge Global).',
    expSub: 'What I have done so far',
    expTitle: 'Work Experience.',
    techSub: 'Tools I use daily',
    techTitle: 'Tech Stack.',
    workSub: 'My work',
    workTitle: 'Projects.',
    workIntro: 'AI, fullstack, fintech, Web3 and government products I built or contributed to. Click a screenshot to see more screens.',
    screens: 'screens',
    openSource: 'Open source',
    close: 'Close',
    contactSub: 'Get in touch',
    contactTitle: 'Contact.',
    contactIntro: 'Open to fullstack and AI product roles, and consultancy.',
    name: 'Your Name',
    namePh: "What's your name?",
    email: 'Your Email',
    emailPh: "What's your email?",
    message: 'Your Message',
    messagePh: 'What do you want to say?',
    send: 'Send',
    sending: 'Sending...',
    sent: 'Thank you. I will get back to you as soon as possible.',
    failed: 'Failed to send:',
    location: 'Hanoi, Vietnam',
    planet: 'Planet model:',
    by: 'by',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
    toggleMenu: 'Toggle menu',
  },
  vi: {
    resume: 'CV',
    role: 'Fullstack Engineer',
    hi: 'Xin chào, tôi là',
    heroLine1: 'Fullstack Engineer: Web, Mobile, AI.',
    heroLine2: 'Tôi xây dựng web, backend và ứng dụng mobile có tính năng AI.',
    introSub: 'Giới thiệu',
    introTitle: 'Tổng quan.',
    intro:
      'Tôi là Đặng Xuân Tùng (Alex), Fullstack Engineer tại Hà Nội, có hơn 6 năm làm phần mềm và khởi đầu từ mobile. Tôi xây dựng web bằng Next.js, backend bằng NestJS, Go và FastAPI, ứng dụng mobile bằng Flutter, React Native, Swift và Kotlin. Tôi tích hợp các tính năng LLM như chat streaming, trích xuất dữ liệu có cấu trúc và MCP tool. Các sản phẩm đã làm gồm thông tin tín dụng (KCI Connect), sàn dữ liệu (VNDT), fintech (9Pay, Loa TingTing), giao dịch crypto (XBIT), học ngoại ngữ với AI (Noidi) và luyện thi chứng chỉ (CertEdge Global).',
    expSub: 'Chặng đường đã qua',
    expTitle: 'Kinh nghiệm.',
    techSub: 'Công cụ dùng hằng ngày',
    techTitle: 'Công nghệ.',
    workSub: 'Sản phẩm',
    workTitle: 'Dự án.',
    workIntro: 'Các sản phẩm AI, fullstack, fintech, Web3 và chính phủ tôi xây dựng hoặc tham gia. Bấm vào ảnh để xem thêm màn hình.',
    screens: 'màn hình',
    openSource: 'Mã nguồn mở',
    close: 'Đóng',
    contactSub: 'Kết nối',
    contactTitle: 'Liên hệ.',
    contactIntro: 'Sẵn sàng cho vị trí fullstack, sản phẩm AI và tư vấn.',
    name: 'Họ tên',
    namePh: 'Bạn tên là gì?',
    email: 'Email',
    emailPh: 'Email của bạn?',
    message: 'Lời nhắn',
    messagePh: 'Bạn muốn trao đổi điều gì?',
    send: 'Gửi',
    sending: 'Đang gửi...',
    sent: 'Cảm ơn bạn. Tôi sẽ phản hồi sớm nhất có thể.',
    failed: 'Gửi thất bại:',
    location: 'Hà Nội, Việt Nam',
    planet: 'Mô hình hành tinh:',
    by: 'của',
    toDark: 'Chuyển sang giao diện tối',
    toLight: 'Chuyển sang giao diện sáng',
    toggleMenu: 'Mở menu',
  },
};

export const LangContext = createContext('en');

// t('key') for UI strings, tr({ en, vi }) for content; plain strings pass through.
export const useT = () => {
  const lang = useContext(LangContext);
  return {
    lang,
    t: (key) => ui[lang][key],
    tr: (v) => (v && typeof v === 'object' ? v[lang] : v),
  };
};

export const initialLang = () => {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'vi') return saved;
  } catch {}
  return navigator.language?.toLowerCase().startsWith('vi') ? 'vi' : 'en';
};
