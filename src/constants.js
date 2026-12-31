// All portfolio content lives here. Edit this file to update the site.

import Tapenny1 from './assets/projects/tapenny/tapenny_1.webp';
import Tapenny2 from './assets/projects/tapenny/tapenny_2.webp';
import Tapenny4 from './assets/projects/tapenny/tapenny_4.webp';
import Xbit1 from './assets/projects/xbit/xbit_1.webp';
import Xbit2 from './assets/projects/xbit/xbit_2.webp';
import Xbit3 from './assets/projects/xbit/xbit_3.webp';
import Xbit4 from './assets/projects/xbit/xbit_4.webp';
import TingTing1 from './assets/projects/9pay/tingting_1.webp';
import TingTing2 from './assets/projects/9pay/tingting_2.webp';
import TingTing3 from './assets/projects/9pay/tingting_3.webp';
import TingTing4 from './assets/projects/9pay/tingting_4.webp';
import NinePay1 from './assets/projects/9pay/9pay_1.webp';
import NinePay2 from './assets/projects/9pay/9pay_2.webp';
import NinePay3 from './assets/projects/9pay/9pay_3.webp';
import HypeApp1 from './assets/projects/7845DB0F-E14E-48E4-86F3-758433CCF3C4.png';
import HypeApp2 from './assets/projects/FILTER_IF.png';
import HypeApp3 from './assets/projects/IF_blocked.png';
import HypeApp4 from './assets/projects/IF_overview_blocked.png';
import HypeApp5 from './assets/projects/04_Plattform_empty.png';
import HypeApp6 from './assets/projects/if_04_what todo with link.png';
import HypeApp7 from './assets/projects/tiktok Scan.png';
import HypeApp8 from './assets/projects/tiktok_overview_short.png';
import HypeWeb1 from './assets/projects/Influencer_profile.png';
import HypeWeb2 from './assets/projects/login.png';
import HypeWeb3 from './assets/projects/Campaigns.png';
import HypeWeb4 from './assets/projects/Choose_Influnecers.png';
import Lumi1 from './assets/projects/unnamed.webp';
import Lumi2 from './assets/projects/unnamed1.webp';
import Lumi3 from './assets/projects/unnamed2.webp';
import Lumi4 from './assets/projects/unnamed3.webp';
import CCVC1 from './assets/projects/ccvc/login_ccvc.png';
import CCVC2 from './assets/projects/ccvc/day_meet.png';
import CCVC3 from './assets/projects/ccvc/day_list_meet.png';
import CCVC4 from './assets/projects/ccvc/Chat.png';

// PDF exported from the CV on TopCV. TopCV links only open for the account owner, so ship the file itself.
export const RESUME_LINK = './Alex-Dang-CV.pdf';
export const EMAIL = 'AlexDangDev@gmail.com';
export const GITHUB = 'https://github.com/ALexDangCoder';
export const LINKEDIN = 'https://www.linkedin.com/in/alexdang2000/';

export const navLinks = [
  { id: 'about', title: { en: 'About', vi: 'Giới thiệu' } },
  { id: 'experience', title: { en: 'Experience', vi: 'Kinh nghiệm' } },
  { id: 'work', title: { en: 'Work', vi: 'Dự án' } },
  { id: 'contact', title: { en: 'Contact', vi: 'Liên hệ' } },
];

export const services = [
  { emoji: '🌐', title: 'Fullstack Engineer',
    desc: { en: 'Next.js, NestJS, Go and FastAPI, from database to UI.', vi: 'Next.js, NestJS, Go và FastAPI, từ cơ sở dữ liệu tới giao diện.' } },
  { emoji: '🤖', title: 'AI Integration',
    desc: { en: 'Gemini and OpenAI features, streaming chat, MCP servers and agents.', vi: 'Tính năng dùng Gemini và OpenAI, chat streaming, MCP server và agent.' } },
  { emoji: '📱', title: 'Mobile Developer',
    desc: { en: 'Flutter, React Native, Swift and Kotlin apps.', vi: 'Ứng dụng Flutter, React Native, Swift và Kotlin.' } },
  { emoji: '🚀', title: 'Release & Review',
    desc: { en: 'CI/CD, store releases, monitoring and code review.', vi: 'CI/CD, phát hành lên store, giám sát lỗi và review code.' } },
];

const PRESENT = { en: 'Present', vi: 'Hiện tại' };

// Titles and dates match the CV (RESUME_LINK). Change both together.
export const experiences = [
  {
    company: 'KCI Solutions',
    title: 'Fullstack Engineer',
    from: '05/2026', to: PRESENT,
    color: '#915eff',
    points: [
      { en: 'Built KCI Connect end to end: three NestJS services (user, payment, credit scoring), a Next.js CMS and the Flutter app, with eKYC and VNPay.',
        vi: 'Xây dựng trọn vẹn KCI Connect: ba service NestJS (người dùng, thanh toán, chấm điểm tín dụng), CMS Next.js và ứng dụng Flutter, tích hợp eKYC và VNPay.' },
      { en: 'Integrated digital contract signing into the Vietnam Data Exchange (VNDT), across its Go and Oracle service and Next.js portals.',
        vi: 'Tích hợp ký số hợp đồng cho Sàn Dữ liệu Việt Nam (VNDT), từ service Go và Oracle tới các cổng web Next.js.' },
    ],
  },
  {
    company: 'XTechGroup - XBIT',
    title: 'Mobile Developer',
    from: '11/2025', to: '05/2026',
    color: '#f5af19',
    points: [
      { en: 'Built the prediction market of a decentralized crypto exchange, with live prices and odds over WebSocket.',
        vi: 'Xây dựng thị trường dự đoán của sàn crypto phi tập trung, giá và tỷ lệ cập nhật trực tiếp qua WebSocket.' },
      { en: 'Built Turnkey MPC wallet creation with biometrics and passkeys, plus order book trading execution.',
        vi: 'Xây dựng tạo ví MPC với Turnkey bằng sinh trắc học và passkey, cùng khớp lệnh order book.' },
      { en: 'Shipped over-the-air updates with Shorebird.', vi: 'Phát hành bản vá OTA bằng Shorebird.' },
    ],
  },
  {
    company: '9Pay',
    title: 'Software Engineer',
    from: '05/2024', to: '11/2025',
    color: '#00cea8',
    points: [
      { en: 'Rebuilt Loa TingTing, the payment speaker app used by 50,000+ merchants.',
        vi: 'Xây dựng lại Loa TingTing, ứng dụng loa thanh toán có hơn 50.000 cửa hàng sử dụng.' },
      { en: 'Set up CI/CD and reviewed code for the team.', vi: 'Thiết lập CI/CD và review code cho đội.' },
      { en: 'Engineered core payment and gamification modules for 9Pay E-Wallet.',
        vi: 'Phát triển module thanh toán lõi và gamification cho Ví điện tử 9Pay.' },
      { en: 'Built the 9Pay BD onboarding app.', vi: 'Xây dựng ứng dụng onboarding 9Pay BD.' },
    ],
  },
  {
    company: 'VMO Holdings',
    title: 'Software Developer',
    from: '02/2023', to: '04/2024',
    color: '#bf61ff',
    points: [
      { en: 'Led the rebuild of the Hoa Phat HAC warranty app, completing a four-month workload in three weeks.',
        vi: 'Dẫn dắt việc xây lại ứng dụng bảo hành Hòa Phát HAC, hoàn thành khối lượng bốn tháng trong ba tuần.' },
      { en: 'Built the HypeSociety cross-platform application.', vi: 'Xây dựng ứng dụng đa nền tảng HypeSociety.' },
    ],
  },
  {
    company: 'Synodus',
    title: 'Mobile Developer',
    from: '08/2020', to: '02/2023',
    color: '#f272c8',
    points: [
      { en: 'Developed three apps for government agencies, including biometrics and Smart OTP.',
        vi: 'Phát triển ba ứng dụng cho cơ quan nhà nước, có sinh trắc học và Smart OTP.' },
      { en: 'Designed backend API integrations.', vi: 'Thiết kế tích hợp API backend.' },
      { en: 'Built offline-first caching mechanisms.', vi: 'Xây dựng cơ chế cache offline-first.' },
    ],
  },
];

// Shown on the 3D tech balls.
export const technologies = [
  'TypeScript', 'React', 'Next.js', 'NestJS', 'Go', 'FastAPI',
  'PostgreSQL', 'Gemini', 'MCP', 'Flutter', 'Swift', 'Kotlin',
];

export const projects = [
  {
    name: 'Tapenny — AI Expense Tracker',
    role: { en: 'Personal project', vi: 'Dự án cá nhân' },
    description: {
      en: 'Native iOS and Android apps where Gemini turns messages and images into structured expenses. Supabase backend with optional sync.',
      vi: 'Ứng dụng iOS và Android native, Gemini chuyển tin nhắn và hình ảnh thành khoản chi có cấu trúc. Backend Supabase, đồng bộ tùy chọn.',
    },
    tags: ['gemini', 'swiftui', 'jetpack-compose', 'supabase'],
    images: [Tapenny1, Tapenny2, Tapenny4],
    links: { TestFlight: 'https://testflight.apple.com/join/h9sufx7s' },
  },
  {
    name: 'Noidi — AI English Tutor',
    role: 'Fullstack Developer',
    description: {
      en: 'AI tutor for spoken English. FastAPI backend using Gemini and OpenAI for streaming chat and conversation scoring, a Next.js CMS and a Flutter app with speech recognition.',
      vi: 'Gia sư AI luyện nói tiếng Anh. Backend FastAPI dùng Gemini và OpenAI cho chat streaming và chấm điểm hội thoại, CMS Next.js và ứng dụng Flutter có nhận dạng giọng nói.',
    },
    tags: ['fastapi', 'gemini', 'openai', 'nextjs', 'flutter'],
    images: [],
    links: {},
  },
  {
    name: 'CertEdge Global Platform',
    role: 'Fullstack Developer',
    description: {
      en: 'Certification exam platform for PMP, PMI-ACP and Scrum. Next.js 16 + React 19 portal, NestJS 10, Prisma 5, VietQR payments and Sentry monitoring.',
      vi: 'Nền tảng luyện thi chứng chỉ PMP, PMI-ACP và Scrum. Cổng học viên Next.js 16 + React 19, NestJS 10, Prisma 5, thanh toán VietQR và giám sát Sentry.',
    },
    tags: ['nextjs', 'nestjs', 'prisma', 'vietqr'],
    images: [],
    links: { Website: 'https://certedge.global' },
  },
  {
    name: 'KCI Connect',
    role: 'Fullstack Engineer',
    description: {
      en: 'Credit information app for identity checks, credit reports and scores. Three NestJS services, a Next.js CMS and a Flutter app, with eKYC and VNPay.',
      vi: 'Ứng dụng thông tin tín dụng: xác minh danh tính, báo cáo và điểm tín dụng. Ba service NestJS, CMS Next.js và ứng dụng Flutter, tích hợp eKYC và VNPay.',
    },
    tags: ['nestjs', 'nextjs', 'flutter', 'ekyc', 'vnpay'],
    images: [],
    links: {},
  },
  {
    name: { en: 'Vietnam Data Exchange (VNDT)', vi: 'Sàn Dữ liệu Việt Nam (VNDT)' },
    role: 'Fullstack Engineer',
    description: {
      en: 'National data and digital asset exchange. FIS SignHub e-signing, negotiation workflows, Go microservices, Next.js portals and a React Native app.',
      vi: 'Sàn giao dịch dữ liệu và tài sản số quốc gia. Ký số FIS SignHub, quy trình đàm phán, microservices Go, cổng web Next.js và ứng dụng React Native.',
    },
    tags: ['nextjs', 'golang', 'react-native', 'oracle'],
    images: [],
    links: {},
  },
  {
    name: { en: 'MCP Servers & Agents', vi: 'MCP Server & Agent' },
    role: { en: 'Personal project', vi: 'Dự án cá nhân' },
    description: {
      en: 'Two Python MCP servers (29 tools for legal case files, 11 for product research) and scheduled agents that write daily reports from Slack, Telegram, Jira and Git.',
      vi: 'Hai MCP server Python (29 tool cho hồ sơ vụ việc pháp lý, 11 tool cho nghiên cứu sản phẩm) và các agent chạy theo lịch, viết báo cáo hằng ngày từ Slack, Telegram, Jira và Git.',
    },
    tags: ['python', 'mcp', 'agents', 'pydantic-ai'],
    images: [],
    links: {},
  },
  {
    name: 'Loa TingTing — 9Pay Soundbox',
    role: 'Software Engineer',
    description: {
      en: 'Smart voice speaker and merchant companion app. Instant VietQR audio broadcasts, Virtual Account pairing, revenue analytics, Smart OTP withdrawals and cashier roles.',
      vi: 'Loa thông báo thông minh và ứng dụng cho cửa hàng. Đọc giao dịch VietQR tức thì, ghép tài khoản ảo, thống kê doanh thu, rút tiền bằng Smart OTP và phân quyền thu ngân.',
    },
    tags: ['flutter', 'riverpod', 'iot', 'vietqr', 'smart-otp'],
    images: [TingTing1, TingTing2, TingTing3, TingTing4],
    links: {
      'App Store': 'https://apps.apple.com/vn/app/loa-tingting/id6475139294',
      'Google Play': 'https://play.google.com/store/apps/details?id=com.nine.pay.soundbox.nine_sound_box',
      Website: 'https://loatingting.vn',
    },
  },
  {
    name: 'XBIT — Web3 Trading & Perps DEX',
    role: 'Mobile Developer',
    description: {
      en: 'Decentralized perpetuals and crypto trading platform on Solana. Turnkey MPC wallets with biometrics and passkeys, real-time GraphQL market feeds, Shorebird OTA CI/CD, BLoC 9.0.',
      vi: 'Nền tảng giao dịch perpetuals phi tập trung và crypto trên Solana. Ví MPC Turnkey với sinh trắc học và passkey, dữ liệu thị trường GraphQL thời gian thực, CI/CD Shorebird OTA, BLoC 9.0.',
    },
    tags: ['flutter', 'solana', 'turnkey-mpc', 'graphql', 'bloc'],
    images: [Xbit1, Xbit2, Xbit3, Xbit4],
    links: {
      'App Store': 'https://apps.apple.com/sg/app/id6747072897',
      'Google Play': 'https://play.google.com/store/apps/details?id=com.xtech.xbitmobile',
      Website: 'https://xbit.com',
    },
  },
  {
    name: { en: '9Pay E-Wallet', vi: 'Ví điện tử 9Pay' },
    role: 'Software Engineer',
    description: {
      en: 'State Bank of Vietnam-licensed digital wallet with millions of users. Money transfer and billing pipelines, gamification campaigns, biometric auth and PCI-DSS security.',
      vi: 'Ví điện tử được Ngân hàng Nhà nước cấp phép với hàng triệu người dùng. Chuyển tiền, thanh toán hóa đơn, chiến dịch gamification, xác thực sinh trắc học và bảo mật PCI-DSS.',
    },
    tags: ['flutter', 'redux', 'cubit', 'biometrics', 'pci-dss'],
    images: [NinePay1, NinePay2, NinePay3],
    links: {
      'App Store': 'https://apps.apple.com/vn/app/%E1%BB%A9ng-d%E1%BB%A5ng-9pay/id1484320059',
      'Google Play': 'https://play.google.com/store/apps/details?id=vn.ninepay.ewallet',
      Website: 'https://9pay.vn',
    },
  },
  {
    name: 'HypeSociety Platform',
    role: 'Flutter Developer',
    description: {
      en: 'Influencer marketplace matching advertisers with creators. Clean Architecture base, Instagram and TikTok API analytics, campaign tracking and automated payouts.',
      vi: 'Sàn kết nối nhà quảng cáo với influencer. Nền tảng Clean Architecture, phân tích qua API Instagram và TikTok, theo dõi chiến dịch và thanh toán tự động.',
    },
    tags: ['flutter', 'flutter-web', 'clean-architecture', 'tiktok-api'],
    images: [HypeApp1, HypeApp2, HypeApp3, HypeApp4, HypeApp5, HypeApp6, HypeApp7, HypeApp8, HypeWeb1, HypeWeb2, HypeWeb3, HypeWeb4],
    links: {
      'Google Play': 'https://play.google.com/store/apps/details?id=com.hypesociety.app',
    },
  },
  {
    name: { en: 'Government CCVC System', vi: 'Hệ thống CCVC Chính phủ' },
    role: { en: 'Ministry of Planning & Investment', vi: 'Bộ Kế hoạch và Đầu tư' },
    description: {
      en: 'Paperless governance for decree processing, task assignment and council meetings. Biometric security, Smart OTP, text-to-speech and encrypted offline caches.',
      vi: 'Chính phủ không giấy: xử lý văn bản, giao việc và họp hội đồng. Bảo mật sinh trắc học, Smart OTP, chuyển văn bản thành giọng nói và cache offline mã hóa.',
    },
    tags: ['flutter', 'mvvm', 'biometrics', 'tts'],
    images: [CCVC1, CCVC2, CCVC3, CCVC4],
    links: {},
  },
  {
    name: 'Lumi Smart Home',
    role: 'Core Flutter Engineer',
    description: {
      en: 'Smart home and AI camera controller. Real-time WebSocket events, low-latency live camera view, automation scenarios and device status sync.',
      vi: 'Ứng dụng điều khiển nhà thông minh và camera AI. Sự kiện WebSocket thời gian thực, xem camera trực tiếp độ trễ thấp, kịch bản tự động và đồng bộ trạng thái thiết bị.',
    },
    tags: ['flutter', 'websockets', 'live-video', 'bloc'],
    images: [Lumi1, Lumi2, Lumi3, Lumi4],
    links: {},
  },
];

export const openSource = [
  { name: 'mineral_management',
    desc: { en: 'Mining resource management app: Flutter, Clean Architecture, BLoC/Cubit, Google Maps.', vi: 'Ứng dụng quản lý tài nguyên khoáng sản: Flutter, Clean Architecture, BLoC/Cubit, Google Maps.' } },
  { name: 'demo_scan_body_FlutterWithMediaPipe',
    desc: { en: 'On-device pose, face mesh and hand tracking with MediaPipe in Flutter.', vi: 'Nhận diện tư thế, khuôn mặt và bàn tay ngay trên thiết bị bằng MediaPipe trong Flutter.' } },
  { name: 'flutter_base_bloc_cubit_syn',
    desc: { en: 'Flutter 3.35+ starter architecture with BLoC & Cubit, FVM and CI/CD.', vi: 'Kiến trúc khởi tạo Flutter 3.35+ với BLoC & Cubit, FVM và CI/CD.' } },
  { name: 'flutter-crypto-trading-wallet',
    desc: { en: 'Crypto trading and wallet UI kit for Flutter with dark mode and charts.', vi: 'Bộ UI giao dịch và ví crypto cho Flutter, có dark mode và biểu đồ.' } },
  { name: 'ytfsoft_landing_page',
    desc: { en: 'Landing page with React, Vite, Tailwind and Google Sheets as CMS.', vi: 'Landing page với React, Vite, Tailwind và Google Sheets làm CMS.' } },
];
