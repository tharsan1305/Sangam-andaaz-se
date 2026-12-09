import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AppStateProvider } from './context/AppStateContext';
import { BookPage } from './pages/BookPage';
import { HomePage } from './pages/HomePage';
import { ProcessingPage } from './pages/ProcessingPage';
import { RecipePage } from './pages/RecipePage';
import { RecordPage } from './pages/RecordPage';
import { TranscriptPage } from './pages/TranscriptPage';

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-[#E8A317]/35 bg-white p-8 text-center shadow-sm">
      <h1 className="font-serif text-3xl font-bold text-[#6B1E2E]">Page not found</h1>
      <p className="mt-2 text-sm text-[#6C5245]">
        We couldn&apos;t find that kitchen page. Let&apos;s head back to the start.
      </p>
      <Link
        to="/"
        className="mt-5 inline-flex min-h-[44px] items-center rounded-2xl bg-[#6B1E2E] px-5 py-2.5 text-sm font-semibold text-[#FFF8EC] hover:bg-[#4F1420]"
      >
        Back to Home
      </Link>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppStateProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/record" element={<RecordPage />} />
            <Route path="/processing/:jobId" element={<ProcessingPage />} />
            <Route path="/transcript/:jobId" element={<TranscriptPage />} />
            <Route path="/recipe/:id" element={<RecipePage />} />
            <Route path="/book" element={<BookPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </AppStateProvider>
    </BrowserRouter>
  );
}

export default App;
