import { useState, useRef, useEffect, useCallback } from "react";
import DashboardLayout from "../components/DashboardLayout";

const S: Record<string, React.CSSProperties> = {
  card:  { background: "#0f0f1a", border: "1px solid rgba(168,85,247,0.2)", borderRadius: 16, padding: 24, marginBottom: 20 },
  label: { color: "#c084fc", fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" as const, display: "block", marginBottom: 6 },
  input: { width: "100%", background: "rgba(168,85,247,0.05)", border: "1px solid rgba(168,85,247,0.2)", borderRadius: 10, padding: "11px 14px", color: "#f0f0ff", fontSize: 14, boxSizing: "border-box" as const, outline: "none" },
  btn:   { background: "linear-gradient(135deg,#9333ea,#7c3aed)", border: "none", borderRadius: 10, padding: "11px 22px", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer" },
};

const VOICE_OPTIONS = [
  { id: "bn-female", name: "Bangla Female",      lang: "বাংলা",      langCode: "bn-BD", gender: "female" },
  { id: "bn-male",   name: "Bangla Male",        lang: "বাংলা",      langCode: "bn-BD", gender: "male"   },
  { id: "en-female", name: "English Female",     lang: "English",    langCode: "en-US", gender: "female" },
  { id: "en-male",   name: "English Male",       lang: "English",    langCode: "en-US", gender: "male"   },
  { id: "mixed",     name: "Bangla-English Mix", lang: "বাংলা + EN", langCode: "bn-BD", gender: "female" },
];

interface HistoryEntry {
  id: number; text: string; voice_type: string; language: string; duration: string; created_at: string;
}

const apiFetch = (url: string, opts?: RequestInit) =>
  fetch(url, { credentials: "include", headers: { "Content-Type": "application/json" }, ...opts });

function speakText(txt: string, voiceId: string, speed: number, pitch: number, onEnd?: () => void) {
  window.speechSynthesis.cancel();
  const vo = VOICE_OPTIONS.find(v => v.id === voiceId) || VOICE_OPTIONS[0];
  const utt = new SpeechSynthesisUtterance(txt);
  utt.lang  = vo.langCode;
  utt.rate  = speed;
  utt.pitch = pitch;
  const voices = window.speechSynthesis.getVoices();
  const best = voices.find(v =>
    v.lang.startsWith(vo.langCode.slice(0, 2)) &&
    (vo.gender === "female" ? /female|woman|zira|samantha|karen/i.test(v.name) : /male|man|david|daniel/i.test(v.name))
  ) || voices.find(v => v.lang.startsWith(vo.langCode.slice(0, 2)))
    || voices.find(v => v.lang.startsWith("en"));
  if (best) utt.voice = best;
  utt.onend  = () => onEnd?.();
  utt.onerror = () => onEnd?.();
  setTimeout(() => window.speechSynthesis.speak(utt), 50);
  return utt;
}

export default function AIVoiceDashboard({ onBack }: { onBack?: () => void }) {
  const [tab, setTab]   = useState<"generate" | "history">("generate");
  const [text, setText] = useState("");
  const [selectedVoice, setSelectedVoice] = useState("bn-female");
  const [speed, setSpeed] = useState(1.0);
  const [pitch, setPitch] = useState(1.0);
  const [generating, setGenerating] = useState(false);
  const [generated,  setGenerated]  = useState(false);
  const [playing,    setPlaying]    = useState(false);
  const [usingElevenLabs, setUsingElevenLabs] = useState(false);
  const [stats,   setStats]   = useState({ generated: 0, downloads: 0, monthly_chars_used: 0, monthly_chars_limit: 10000 });
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [msg, setMsg] = useState<{ text: string; type: "ok" | "warn" | "err" } | null>(null);

  const lastTextRef    = useRef<string>("");
  const lastVoiceRef   = useRef<string>("bn-female");
  const lastAudioRef   = useRef<HTMLAudioElement | null>(null);
  const lastAudioData  = useRef<string>("");

  useEffect(() => {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    return () => { window.speechSynthesis.onvoiceschanged = null; };
  }, []);

  const loadData = useCallback(async () => {
    const [sRes, hRes] = await Promise.all([apiFetch("/api/voice/stats"), apiFetch("/api/voice/history")]);
    if (sRes.ok) setStats(await sRes.json());
    if (hRes.ok) setHistory(await hRes.json());
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const showMsg = (text: string, type: "ok" | "warn" | "err" = "ok") => {
    setMsg({ text, type });
    setTimeout(() => setMsg(null), 4000);
  };

  const saveToHistory = async (txt: string, voiceId: string, dur: string) => {
    const vo = VOICE_OPTIONS.find(v => v.id === voiceId)!;
    await apiFetch("/api/voice/save", {
      method: "POST",
      body: JSON.stringify({ text: txt.slice(0, 120), voice_type: vo.name, language: vo.lang, duration: dur, chars_count: txt.length }),
    });
    loadData();
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const txt = text.trim();
    if (!txt) return;

    setGenerating(true);
    setGenerated(false);
    setPlaying(false);
    window.speechSynthesis.cancel();
    if (lastAudioRef.current) { lastAudioRef.current.pause(); lastAudioRef.current = null; }

    lastTextRef.current  = txt;
    lastVoiceRef.current = selectedVoice;
    const estDur = `~${Math.ceil(txt.length / (15 * speed))}s`;

    try {
      const res  = await apiFetch("/api/voice/generate", { method: "POST", body: JSON.stringify({ text: txt, voice_type: selectedVoice }) });
      const data = await res.json();

      if (data.audio) {
        const audio = new Audio(data.audio);
        lastAudioRef.current  = audio;
        lastAudioData.current = data.audio;
        audio.onended  = () => setPlaying(false);
        audio.onerror  = () => { setPlaying(false); showMsg("⚠️ ElevenLabs playback error", "warn"); };
        audio.play();
        setUsingElevenLabs(true);
        setGenerating(false);
        setGenerated(true);
        setPlaying(true);
        await saveToHistory(txt, selectedVoice, estDur);
        return;
      }
    } catch { /* fallback */ }

    setUsingElevenLabs(false);
    setGenerating(false);
    setGenerated(true);
    setPlaying(true);
    speakText(txt, selectedVoice, speed, pitch, async () => {
      setPlaying(false);
      await saveToHistory(txt, selectedVoice, estDur);
    });
  };

  const handleReplay = () => {
    if (!generated) return;
    if (playing) {
      if (lastAudioRef.current) lastAudioRef.current.pause();
      window.speechSynthesis.cancel();
      setPlaying(false);
      return;
    }
    if (lastAudioRef.current && lastAudioData.current) {
      const audio = new Audio(lastAudioData.current);
      lastAudioRef.current = audio;
      audio.onended = () => setPlaying(false);
      audio.play();
      setPlaying(true);
    } else {
      setPlaying(true);
      speakText(lastTextRef.current, lastVoiceRef.current, speed, pitch, () => setPlaying(false));
    }
  };

  const handleDownload = () => {
    if (!generated) return;
    if (lastAudioData.current) {
      const a = document.createElement("a");
      a.href     = lastAudioData.current;
      a.download = `voice_${Date.now()}.mp3`;
      a.click();
      setStats(s => ({ ...s, downloads: s.downloads + 1 }));
      showMsg("✅ MP3 downloaded!");
    } else {
      showMsg("⚠️ ElevenLabs API key নেই। Web Speech Audio record হচ্ছে না। ElevenLabs key দিলে MP3 download কাজ করবে।", "warn");
    }
  };

  const handleHistoryPlay = (entry: HistoryEntry) => {
    window.speechSynthesis.cancel();
    if (lastAudioRef.current) { lastAudioRef.current.pause(); lastAudioRef.current = null; }
    const voId = VOICE_OPTIONS.find(v => v.name === entry.voice_type)?.id || "bn-female";
    speakText(entry.text, voId, speed, pitch);
  };

  const deleteHistory = async (id: number) => {
    await apiFetch(`/api/voice/history/${id}`, { method: "DELETE" });
    setHistory(h => h.filter(x => x.id !== id));
    setStats(s => ({ ...s, generated: Math.max(0, s.generated - 1) }));
  };

  const charPct = Math.min((text.length / 500) * 100, 100);
  const msgColor = { ok: "#22c55e", warn: "#f59e0b", err: "#ef4444" };

  return (
    <DashboardLayout title="AI Voice Generator">
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        {onBack && (
          <button onClick={onBack} style={{ background: "none", border: "none", color: "#c084fc", fontSize: 20, cursor: "pointer", marginBottom: 16 }}>←</button>
        )}

        {msg && (
          <div style={{ background: `${msgColor[msg.type]}18`, border: `1px solid ${msgColor[msg.type]}40`, borderRadius: 10, padding: "10px 16px", color: msgColor[msg.type], fontSize: 13, marginBottom: 16 }}>
            {msg.text}
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 16 }}>
          {[
            { label: "Generated",   value: String(stats.generated), color: "#a855f7" },
            { label: "Languages",   value: "2",                     color: "#22c55e" },
            { label: "Voice Types", value: "5",                     color: "#f59e0b" },
            { label: "Downloads",   value: String(stats.downloads), color: "#06b6d4" },
          ].map(s => (
            <div key={s.label} style={{ ...S.card, marginBottom: 0, textAlign: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
              <div style={{ color: "#6060a0", fontSize: 12, marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* ElevenLabs Free Credit Bar */}
        {(() => {
          const used  = stats.monthly_chars_used ?? 0;
          const limit = stats.monthly_chars_limit ?? 10000;
          const pct   = Math.min((used / limit) * 100, 100);
          const rem   = Math.max(limit - used, 0);
          const color = pct > 90 ? "#ef4444" : pct > 70 ? "#f59e0b" : "#22c55e";
          return (
            <div style={{ ...S.card, marginBottom: 20, padding: "14px 18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ color: "#c084fc", fontSize: 12, fontWeight: 700, letterSpacing: 1 }}>⚡ ELEVENLABS FREE CREDITS (এই মাসে)</span>
                <span style={{ fontSize: 12, color: color, fontWeight: 700 }}>{rem.toLocaleString()} / {limit.toLocaleString()} characters বাকি</span>
              </div>
              <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 3, transition: "width 0.5s" }} />
              </div>
              <div style={{ fontSize: 11, color: "#5050a0", marginTop: 6 }}>
                {used.toLocaleString()} chars ব্যবহার হয়েছে • ElevenLabs free tier: {limit.toLocaleString()} chars/month •{" "}
                {pct > 90
                  ? "⚠️ Credit প্রায় শেষ! ElevenLabs-এ upgrade করুন।"
                  : "Browser TTS ব্যবহার হলে এই limit প্রযোজ্য নয়।"}
              </div>
            </div>
          );
        })()}

        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {(["generate", "history"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "8px 18px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
              background: tab === t ? "rgba(168,85,247,0.15)" : "rgba(255,255,255,0.04)",
              color: tab === t ? "#c084fc" : "#6060a0",
              borderBottom: `2px solid ${tab === t ? "#a855f7" : "transparent"}`,
            }}>
              {t === "generate" ? "🎙️ Generate" : `📂 History (${history.length})`}
            </button>
          ))}
        </div>

        {tab === "generate" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20 }}>
            <form onSubmit={handleGenerate}>
              <div style={S.card}>
                <label style={S.label}>Text Input</label>
                <textarea
                  value={text}
                  onChange={e => { setText(e.target.value); setGenerated(false); setPlaying(false); window.speechSynthesis.cancel(); }}
                  placeholder="আপনার টেক্সট এখানে লিখুন... বা type your English text here..."
                  rows={6} maxLength={500}
                  style={{ ...S.input, resize: "vertical", fontFamily: "inherit", lineHeight: 1.6 }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, marginBottom: 20 }}>
                  <span style={{ color: "#6060a0", fontSize: 12 }}>{text.length}/500 characters</span>
                  <div style={{ width: 120, height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2, overflow: "hidden", marginTop: 6 }}>
                    <div style={{ height: "100%", width: `${charPct}%`, background: charPct > 90 ? "#ef4444" : "#a855f7", borderRadius: 2 }} />
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <button type="submit" disabled={generating || !text.trim()} style={{ ...S.btn, flex: 1, opacity: generating ? 0.7 : 1 }}>
                    {generating ? "⏳ Generating..." : "🎙️ Generate & Play"}
                  </button>
                  {generated && (
                    <button type="button" onClick={handleReplay} style={{ ...S.btn, background: playing ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", minWidth: 110 }}>
                      {playing ? "⏹ Stop" : "▶ Replay"}
                    </button>
                  )}
                </div>

                {generated && (
                  <div style={{ marginTop: 16, background: "rgba(168,85,247,0.08)", border: "1px solid rgba(168,85,247,0.2)", borderRadius: 12, padding: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <div>
                        <span style={{ color: "#c084fc", fontWeight: 600, fontSize: 14 }}>
                          {playing ? "🔊 Playing..." : "✅ Voice Ready"}
                        </span>
                        <span style={{ marginLeft: 10, fontSize: 11, color: usingElevenLabs ? "#22c55e" : "#6060a0" }}>
                          {usingElevenLabs ? "⚡ ElevenLabs AI" : "🌐 Browser TTS"}
                        </span>
                      </div>
                      <button type="button" onClick={handleDownload} style={{ background: "rgba(168,85,247,0.2)", border: "1px solid rgba(168,85,247,0.3)", borderRadius: 6, padding: "5px 12px", color: "#c084fc", fontSize: 12, cursor: "pointer" }}>
                        ⬇️ {usingElevenLabs ? "Download MP3" : "Download"}
                      </button>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: playing ? "100%" : "0%", background: usingElevenLabs ? "#22c55e" : "#a855f7", borderRadius: 2, transition: playing ? `width ${Math.ceil(text.length / (15 * speed))}s linear` : "none" }} />
                      </div>
                      <span style={{ color: "#6060a0", fontSize: 12 }}>~{Math.ceil(text.length / (15 * speed))}s</span>
                    </div>
                    <div style={{ marginTop: 10, color: "#5050a0", fontSize: 11 }}>
                      ✅ History-তে save হয়েছে • Voice: {VOICE_OPTIONS.find(v => v.id === selectedVoice)?.name}
                    </div>
                  </div>
                )}
              </div>

              {!usingElevenLabs && generated && (
                <div style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.15)", borderRadius: 10, padding: "12px 16px", fontSize: 12, color: "#a0a0c0", marginTop: 12 }}>
                  💡 <strong style={{ color: "#f59e0b" }}>উন্নত AI কণ্ঠ চান?</strong> <a href="https://elevenlabs.io" target="_blank" rel="noreferrer" style={{ color: "#a855f7" }}>elevenlabs.io</a> থেকে free API key নিয়ে <code style={{ color: "#c084fc" }}>ELEVENLABS_API_KEY</code> env var set করুন। এখন Browser TTS ব্যবহার হচ্ছে।
                </div>
              )}
            </form>

            <div>
              <div style={S.card}>
                <label style={S.label}>Voice Type</label>
                {VOICE_OPTIONS.map(v => (
                  <div key={v.id} onClick={() => { setSelectedVoice(v.id); setGenerated(false); setPlaying(false); window.speechSynthesis.cancel(); }} style={{
                    display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, marginBottom: 6, cursor: "pointer",
                    background: selectedVoice === v.id ? "rgba(168,85,247,0.15)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${selectedVoice === v.id ? "rgba(168,85,247,0.4)" : "transparent"}`,
                  }}>
                    <span style={{ fontSize: 18 }}>{v.gender === "female" ? "👩" : "👨"}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: "#f0f0ff", fontSize: 13, fontWeight: 600 }}>{v.name}</div>
                      <div style={{ color: "#6060a0", fontSize: 11 }}>{v.lang}</div>
                    </div>
                    {selectedVoice === v.id && <span style={{ color: "#a855f7" }}>✓</span>}
                  </div>
                ))}
              </div>

              <div style={S.card}>
                <label style={S.label}>Speed: {speed.toFixed(1)}x</label>
                <input type="range" min="0.5" max="2" step="0.1" value={speed} onChange={e => setSpeed(Number(e.target.value))} style={{ width: "100%", accentColor: "#a855f7", marginBottom: 16 }} />
                <label style={S.label}>Pitch: {pitch.toFixed(1)}</label>
                <input type="range" min="0.5" max="2" step="0.1" value={pitch} onChange={e => setPitch(Number(e.target.value))} style={{ width: "100%", accentColor: "#a855f7" }} />
              </div>
            </div>
          </div>
        )}

        {tab === "history" && (
          <div style={S.card}>
            <h3 style={{ margin: "0 0 16px", color: "#fff", fontSize: 16 }}>
              📂 Generated Audio History
              {history.length === 0 && <span style={{ color: "#4040a0", fontSize: 13, fontWeight: 400, marginLeft: 12 }}>(এখনো কোনো voice generate করা হয়নি)</span>}
            </h3>
            {history.map(h => (
              <div key={h.id} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: 16, marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ color: "#f0f0ff", fontSize: 13, marginBottom: 6, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>"{h.text}"</div>
                  <div style={{ display: "flex", gap: 12, color: "#6060a0", fontSize: 12, flexWrap: "wrap" }}>
                    <span>🎤 {h.voice_type}</span>
                    <span>⏱ {h.duration}</span>
                    <span>📅 {new Date(h.created_at).toLocaleDateString("en-GB")}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                  <button onClick={() => handleHistoryPlay(h)} style={{ background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.2)", borderRadius: 6, padding: "6px 12px", color: "#c084fc", fontSize: 12, cursor: "pointer" }}>▶ Play</button>
                  <button onClick={() => deleteHistory(h.id)} style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)", borderRadius: 6, padding: "6px 10px", color: "#ef4444", fontSize: 12, cursor: "pointer" }}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
