import { Suspense, useEffect, useState } from 'react';
import db, { storage } from './utils/firebase';
import { FEATURE_FLAGS } from './config/featureFlags';
import { EMAIL, GITHUB, LINKEDIN, RESUME_LINK } from './constants';
import { LangContext, initialLang } from './i18n';
import { About, Contact, Experience, Footer, Hero, Navbar, StarsCanvas, Tech, Works } from './components/sections';

const store = {
  get: (k) => { try { return localStorage.getItem(k) === 'true'; } catch { return false; } },
  set: (k) => { try { localStorage.setItem(k, 'true'); } catch {} },
  del: (k) => { try { localStorage.removeItem(k); } catch {} },
};
const ADMIN = 'portfolio_admin_logged';
const PREVIEW = 'portfolio_preview_override';

const Maintenance = ({ onUnlock }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (code.trim() === FEATURE_FLAGS.ADMIN_PASSCODE) {
      store.set(PREVIEW);
      store.set(ADMIN);
      onUnlock();
    } else setError('Mã truy cập không chính xác. Vui lòng kiểm tra lại.');
  };
  return (
    <main className="hero-bg flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-lg rounded-2xl bg-black-100 p-8 shadow-card">
        <span className="text-sm uppercase tracking-wider text-accent">Alex Dang Portfolio</span>
        <h1 className="mt-2 text-3xl font-black">Portfolio In Private Mode</h1>
        <p className="mt-4 text-secondary">
          Trang portfolio hiện đang tạm ẩn để cập nhật dự án mới và nâng cấp hạ tầng. Nếu bạn có lời mời hợp tác hoặc cần
          liên hệ trực tiếp, vui lòng kết nối qua các kênh dưới đây:
        </p>
        <div className="mt-4 flex gap-4 text-accent underline">
          <a href={`mailto:${EMAIL}`}>Email</a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        <form onSubmit={submit} className="mt-8">
          <label htmlFor="passcode" className="text-sm text-secondary">Quyền xem trước (Nhập mã truy cập):</label>
          <div className="mt-2 flex gap-2">
            <input id="passcode" type="password" autoComplete="off" value={code} placeholder="Nhập mã truy cập..."
              onChange={(e) => { setCode(e.target.value); setError(''); }}
              className="flex-1 rounded-lg bg-tertiary px-4 py-3 outline-none focus:ring-2 focus:ring-accent" />
            <button className="rounded-lg bg-accent px-4 font-semibold text-white">Mở khóa xem</button>
          </div>
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </form>
      </div>
    </main>
  );
};

// ponytail: upload is gated only by the client-side passcode, so Storage rules must allow public writes
// to cv/cv.pdf. Anyone who reads the bundle can overwrite the CV. Move to Firebase Auth if that matters.
const CV_PATH = 'cv/cv.pdf';
const MAX_CV_BYTES = 10 * 1024 * 1024;

const CvPage = ({ isAdmin }) => {
  const [url, setUrl] = useState(null);
  const [state, setState] = useState('loading'); // loading | ready
  const [msg, setMsg] = useState('');

  const load = () => storage.ref(CV_PATH).getDownloadURL()
    .then((u) => { setUrl(`${u}&t=${Date.now()}`); setState('ready'); })
    .catch(() => { setUrl(RESUME_LINK); setState('ready'); }); // nothing uploaded: use the bundled PDF
  useEffect(() => { load(); }, []);

  const upload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.type !== 'application/pdf') return setMsg('Chỉ nhận file PDF.');
    if (file.size > MAX_CV_BYTES) return setMsg('File quá 10 MB.');
    setMsg('Đang tải lên...');
    try {
      await storage.ref(CV_PATH).put(file, { contentType: 'application/pdf', cacheControl: 'no-cache' });
      setMsg('Đã cập nhật CV.');
      load();
    } catch (err) {
      setMsg('Lỗi tải lên: ' + err.message);
    }
  };

  return (
    <main className="flex h-screen flex-col bg-primary">
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
        <a href="#" className="font-medium text-accent">← Alex Dang</a>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          {msg && <span className="text-secondary">{msg}</span>}
          {isAdmin && (
            <label className="cursor-pointer rounded-lg border border-accent px-3 py-1.5 font-medium">
              Upload PDF
              <input type="file" accept="application/pdf" onChange={upload} className="hidden" />
            </label>
          )}
          {url && <a href={url} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-accent px-3 py-1.5 font-semibold text-white">Tải về</a>}
        </div>
      </div>
      {state === 'ready' && <iframe src={url} title="CV" className="w-full flex-1 border-0" />}
      {state === 'loading' && <p className="p-6 text-secondary">Đang tải CV...</p>}
    </main>
  );
};

const AdminBar = ({ isSiteEnabled, onToggleLocal, onLogout }) => {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const toggle = async () => {
    setLoading(true);
    setMsg('Đang cập nhật lên Firestore...');
    const next = !isSiteEnabled;
    try {
      await db.collection(FEATURE_FLAGS.FIRESTORE_COLLECTION).doc(FEATURE_FLAGS.FIRESTORE_DOC)
        .set({ is_enabled: next, updated_at: new Date().toISOString() }, { merge: true });
      onToggleLocal(next);
      setMsg(`Đã chuyển trạng thái: ${next ? 'HIỂN THỊ (PUBLIC)' : 'ĐANG ẨN (PRIVATE)'}`);
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      setMsg('Lỗi cập nhật Firestore: ' + err.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex w-[min(95vw,720px)] -translate-x-1/2 flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/50 bg-black-100/95 px-4 py-3 text-sm backdrop-blur">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-secondary">Admin · Trạng thái công khai:</span>
        <span className={`rounded-full px-2 py-0.5 font-semibold ${isSiteEnabled ? 'bg-emerald-500/15 text-emerald-700' : 'bg-red-500/15 text-red-700'}`}>
          {isSiteEnabled ? 'Public (Đang Hiện)' : 'Private (Đang Ẩn)'}
        </span>
        {msg && <span className="text-secondary">{msg}</span>}
      </div>
      <div className="flex gap-2">
        <button onClick={toggle} disabled={loading} className="rounded-lg bg-accent px-3 py-1.5 font-semibold text-white disabled:opacity-60">
          {loading ? 'Đang lưu...' : isSiteEnabled ? 'Tắt Website' : 'Bật Website'}
        </button>
        <button onClick={onLogout} className="rounded-lg border border-secondary/40 px-3 py-1.5">Thoát Admin</button>
      </div>
    </div>
  );
};

export default function App() {
  const [isSiteEnabled, setIsSiteEnabled] = useState(FEATURE_FLAGS.DEFAULT_SITE_ENABLED);
  const [isAdmin, setIsAdmin] = useState(false);
  const [hasOverride, setHasOverride] = useState(false);
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const [lang, setLangState] = useState(initialLang);
  const setLang = (l) => {
    setLangState(l);
    try { localStorage.setItem('lang', l); } catch {}
  };
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  // ?admin=<code> or ?preview=<code> unlock, remembered in localStorage.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const admin = params.get('admin');
    const preview = params.get('preview');
    if (admin === FEATURE_FLAGS.ADMIN_PASSCODE || store.get(ADMIN)) {
      setIsAdmin(true);
      setHasOverride(true);
      store.set(ADMIN);
      store.set(PREVIEW);
    } else if (preview === FEATURE_FLAGS.ADMIN_PASSCODE || preview === 'true' || store.get(PREVIEW)) {
      setHasOverride(true);
      store.set(PREVIEW);
    }
  }, []);

  // Real-time Firestore feature flag.
  useEffect(() => {
    try {
      return db.collection(FEATURE_FLAGS.FIRESTORE_COLLECTION).doc(FEATURE_FLAGS.FIRESTORE_DOC).onSnapshot(
        (doc) => {
          const v = doc.exists ? doc.data()?.is_enabled : undefined;
          if (typeof v === 'boolean') setIsSiteEnabled(v);
        },
        (err) => console.warn('Firestore feature flag listener error:', err)
      );
    } catch (err) {
      console.warn('Firebase error initializing feature flag listener:', err);
    }
  }, []);

  if (!(isSiteEnabled || hasOverride || isAdmin)) {
    return <Maintenance onUnlock={() => { setHasOverride(true); setIsAdmin(true); }} />;
  }

  if (hash === '#/cv') return <CvPage isAdmin={isAdmin} />;

  return (
    <LangContext.Provider value={lang}>
    <div className="relative z-0 bg-primary">
      <div className="hero-bg">
        <Navbar setLang={setLang} />
        <Hero />
      </div>
      <About />
      <Experience />
      <Tech />
      <Works />
      <div className="relative z-0">
        <Contact />
        <Suspense fallback={null}><StarsCanvas /></Suspense>
      </div>
      <Footer />
      {isAdmin && (
        <AdminBar
          isSiteEnabled={isSiteEnabled}
          onToggleLocal={setIsSiteEnabled}
          onLogout={() => {
            store.del(ADMIN);
            store.del(PREVIEW);
            setIsAdmin(false);
            setHasOverride(false);
          }}
        />
      )}
    </div>
    </LangContext.Provider>
  );
}
