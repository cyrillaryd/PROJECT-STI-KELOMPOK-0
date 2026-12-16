import React, { useEffect, useRef, useState } from 'react';
import {
  askGeminiAnalyst,
  getSavedApiKey,
  hasEnvApiKey,
  saveApiKey,
} from '../services/geminiService';
import type { ChatMessage, DashboardFilters, Observation } from '../types';

interface AIAnalystDrawerProps {
  open: boolean;
  onClose: () => void;
  filteredData: Observation[];
  filters: DashboardFilters;
  initialPrompt?: string | null;
  onConsumeInitialPrompt: () => void;
}

const QUICK_PROMPTS = [
  'Buat ringkasan eksekutif dari filter data saat ini beserta 3 rekomendasi prioritas.',
  'Bandingkan potensi profitabilitas Segmen 1 (Niche Daya Beli Tinggi) vs Segmen 3 (Pilar Utama Pendapatan).',
  'Kategori mana yang paling berpeluang naik kelas ke Segmen 3 (Pilar Utama Pendapatan) pada 2025?',
  'Bagaimana strategi menaikkan ARPU di Segmen 4 tanpa mengorbankan penetrasi?',
];

export const AIAnalystDrawer: React.FC<AIAnalystDrawerProps> = ({
  open,
  onClose,
  filteredData,
  filters,
  initialPrompt,
  onConsumeInitialPrompt,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Halo! Saya Analis Strategis AI berbasis Gemini 3.5 Flash. Saya membaca filter aktif dan 65 observasi klasterisasi K-Means & PCA di dasbor ini. Silakan pilih pertanyaan cepat atau ajukan pertanyaan bisnis Anda.',
      timestamp: 'Siap',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiKeyInput, setApiKeyInput] = useState(() => getSavedApiKey());
  const [showKeyConfig, setShowKeyConfig] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendPrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError(null);
    const now = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: now,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const reply = await askGeminiAnalyst(trimmed, filteredData, filters, apiKeyInput);
      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: reply,
          timestamp: new Date().toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        },
      ]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Terjadi kesalahan saat menghubungi Gemini.';
      setError(msg);
      if (msg.includes('API Key')) {
        setShowKeyConfig(true);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && initialPrompt) {
      void sendPrompt(initialPrompt);
      onConsumeInitialPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialPrompt]);

  if (!open) return null;

  const envConfigured = hasEnvApiKey();

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-on-surface/30 backdrop-blur-[1px]">
      <div
        className="w-full max-w-md bg-surface-card h-full shadow-2xl border-l border-outline-variant flex flex-col"
        role="dialog"
        aria-label="Analis Strategis AI Gemini"
      >
        {/* Drawer Header */}
        <header className="px-5 py-4 border-b border-outline-variant bg-surface-subtle flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-md bg-deep-olive text-on-deep-olive flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                auto_awesome
              </span>
            </span>
            <div>
              <h2 className="font-headline text-title-md text-on-surface">
                Analis Strategis AI
              </h2>
              <p className="font-mono text-mono-sm text-on-surface-variant">
                Gemini 3.5 Flash • {filteredData.length} obs aktif
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {!envConfigured && (
              <button
                type="button"
                onClick={() => setShowKeyConfig((v) => !v)}
                title="Pengaturan Gemini API Key"
                className="p-2 rounded text-on-surface-variant hover:bg-outline-variant/50 hover:text-on-surface transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  key
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup panel AI"
              className="p-2 rounded text-on-surface-variant hover:bg-outline-variant/50 hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </header>

        {/* Optional API Key Bar when GEMINI_API_KEY env is not injected */}
        {showKeyConfig && !envConfigured && (
          <div className="px-5 py-3 bg-warm-ochre-tint/70 border-b border-outline-variant flex flex-col gap-2">
            <p className="font-body text-body-sm text-on-warm-ochre">
              Masukkan <strong>Gemini API Key</strong> (disimpan di browser lokal) atau atur{' '}
              <code className="font-mono text-[11px]">GEMINI_API_KEY</code> di{' '}
              <code className="font-mono text-[11px]">.env.local</code>.
            </p>
            <div className="flex gap-2">
              <input
                type="password"
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
                placeholder="AIzaSy..."
                className="flex-1 rounded bg-surface-card border border-outline-variant px-3 py-1.5 font-mono text-mono-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary/30"
              />
              <button
                type="button"
                onClick={() => {
                  saveApiKey(apiKeyInput);
                  setShowKeyConfig(false);
                  setError(null);
                }}
                className="px-3 py-1.5 rounded bg-deep-olive text-on-deep-olive font-label text-label-sm hover:opacity-90"
              >
                Simpan
              </button>
            </div>
          </div>
        )}

        {/* Quick Prompts */}
        <div className="px-5 py-3 border-b border-outline-variant bg-surface/60">
          <p className="font-label text-label-sm text-on-surface-variant uppercase mb-2">
            Pertanyaan Cepat
          </p>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={loading}
                onClick={() => void sendPrompt(q)}
                className="text-left px-2.5 py-1.5 rounded bg-surface-card border border-outline-variant font-body text-[12px] text-on-surface hover:border-deep-olive hover:bg-deep-olive-tint/40 transition-colors disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3.5">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[90%] rounded-card px-4 py-3 text-body-sm whitespace-pre-wrap leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-deep-olive text-on-deep-olive'
                    : 'bg-surface-subtle text-on-surface border border-outline-variant'
                }`}
              >
                {m.text}
              </div>
              <span className="font-mono text-[10px] text-on-surface-variant mt-1 px-1">
                {m.role === 'user' ? 'Anda' : 'Gemini AI'} • {m.timestamp}
              </span>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-body-sm text-on-surface-variant px-2">
              <span className="w-2 h-2 rounded-full bg-deep-olive animate-pulse" />
              <span>Menganalisis data klasterisasi...</span>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-md bg-terracotta-tint border border-terracotta/40 text-on-terracotta text-body-sm">
              {error}
            </div>
          )}
        </div>

        {/* Input Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendPrompt(input);
          }}
          className="p-4 border-t border-outline-variant bg-surface-card flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tanyakan insight klaster, tren, atau strategi..."
            disabled={loading}
            className="flex-1 rounded-md bg-surface-subtle border border-outline-variant px-3.5 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary/30"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-deep-olive text-on-deep-olive transition-opacity hover:opacity-90 disabled:opacity-40"
            aria-label="Kirim pertanyaan"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              send
            </span>
          </button>
        </form>
      </div>
    </div>
  );
};
