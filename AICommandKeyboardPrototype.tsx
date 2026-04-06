import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, Palette, TerminalSquare, Wifi, Keyboard as KeyboardIcon, Zap, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const KEY_ROWS = [
  [
    { label: '`', code: 'Backquote' },
    { label: '1', code: 'Digit1' },
    { label: '2', code: 'Digit2' },
    { label: '3', code: 'Digit3' },
    { label: '4', code: 'Digit4' },
    { label: '5', code: 'Digit5' },
    { label: '6', code: 'Digit6' },
    { label: '7', code: 'Digit7' },
    { label: '8', code: 'Digit8' },
    { label: '9', code: 'Digit9' },
    { label: '0', code: 'Digit0' },
    { label: '-', code: 'Minus' },
    { label: '=', code: 'Equal' },
    { label: 'Backspace', code: 'Backspace', width: 2 }
  ],
  [
    { label: 'Tab', code: 'Tab', width: 1.5 },
    { label: 'Q', code: 'KeyQ' },
    { label: 'W', code: 'KeyW' },
    { label: 'E', code: 'KeyE' },
    { label: 'R', code: 'KeyR' },
    { label: 'T', code: 'KeyT' },
    { label: 'Y', code: 'KeyY' },
    { label: 'U', code: 'KeyU' },
    { label: 'I', code: 'KeyI' },
    { label: 'O', code: 'KeyO' },
    { label: 'P', code: 'KeyP' },
    { label: '[', code: 'BracketLeft' },
    { label: ']', code: 'BracketRight' },
    { label: '\\', code: 'Backslash', width: 1.5 }
  ],
  [
    { label: 'Caps', code: 'CapsLock', width: 1.75 },
    { label: 'A', code: 'KeyA' },
    { label: 'S', code: 'KeyS' },
    { label: 'D', code: 'KeyD' },
    { label: 'F', code: 'KeyF' },
    { label: 'G', code: 'KeyG' },
    { label: 'H', code: 'KeyH' },
    { label: 'J', code: 'KeyJ' },
    { label: 'K', code: 'KeyK' },
    { label: 'L', code: 'KeyL' },
    { label: ';', code: 'Semicolon' },
    { label: "'", code: 'Quote' },
    { label: 'Enter', code: 'Enter', width: 2.25 }
  ],
  [
    { label: 'Shift', code: 'ShiftLeft', width: 2.25 },
    { label: 'Z', code: 'KeyZ' },
    { label: 'X', code: 'KeyX' },
    { label: 'C', code: 'KeyC' },
    { label: 'V', code: 'KeyV' },
    { label: 'B', code: 'KeyB' },
    { label: 'N', code: 'KeyN' },
    { label: 'M', code: 'KeyM' },
    { label: ',', code: 'Comma' },
    { label: '.', code: 'Period' },
    { label: '/', code: 'Slash' },
    { label: 'Shift', code: 'ShiftRight', width: 2.75 }
  ],
  [
    { label: 'Ctrl', code: 'ControlLeft', width: 1.4 },
    { label: 'Alt', code: 'AltLeft', width: 1.4 },
    { label: 'Space', code: 'Space', width: 6 },
    { label: 'Alt', code: 'AltRight', width: 1.4 },
    { label: 'Ctrl', code: 'ControlRight', width: 1.4 },
    { label: '←', code: 'ArrowLeft' },
    { label: '↑', code: 'ArrowUp' },
    { label: '↓', code: 'ArrowDown' },
    { label: '→', code: 'ArrowRight' }
  ]
];

const PHONE_ROWS = [
  [
    { label: 'Q', code: 'KeyQ' },
    { label: 'W', code: 'KeyW' },
    { label: 'E', code: 'KeyE' },
    { label: 'R', code: 'KeyR' },
    { label: 'T', code: 'KeyT' },
    { label: 'Y', code: 'KeyY' },
    { label: 'U', code: 'KeyU' },
    { label: 'I', code: 'KeyI' },
    { label: 'O', code: 'KeyO' },
    { label: 'P', code: 'KeyP' }
  ],
  [
    { label: 'A', code: 'KeyA' },
    { label: 'S', code: 'KeyS' },
    { label: 'D', code: 'KeyD' },
    { label: 'F', code: 'KeyF' },
    { label: 'G', code: 'KeyG' },
    { label: 'H', code: 'KeyH' },
    { label: 'J', code: 'KeyJ' },
    { label: 'K', code: 'KeyK' },
    { label: 'L', code: 'KeyL' }
  ],
  [
    { label: '⇧', code: 'ShiftLeft', width: 1.4 },
    { label: 'Z', code: 'KeyZ' },
    { label: 'X', code: 'KeyX' },
    { label: 'C', code: 'KeyC' },
    { label: 'V', code: 'KeyV' },
    { label: 'B', code: 'KeyB' },
    { label: 'N', code: 'KeyN' },
    { label: 'M', code: 'KeyM' },
    { label: '⌫', code: 'Backspace', width: 1.4 }
  ],
  [
    { label: '123', code: 'Mode123', width: 1.5 },
    { label: 'Cmd', code: 'Command', width: 1.5 },
    { label: 'Space', code: 'Space', width: 4.2 },
    { label: 'Enter', code: 'Enter', width: 1.8 }
  ]
];

const keycapThemes = {
  neon: 'from-fuchsia-500/40 via-cyan-400/30 to-violet-500/40 border-fuchsia-300/50 text-white',
  obsidian: 'from-zinc-900 via-zinc-800 to-zinc-900 border-zinc-600 text-zinc-100',
  retro: 'from-amber-200 via-orange-100 to-yellow-200 border-amber-500 text-zinc-900',
  glacier: 'from-sky-200 via-cyan-100 to-blue-200 border-sky-400 text-slate-900'
};

const rgbThemes = {
  aurora: 'bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_30%),radial-gradient(circle_at_top_right,rgba(217,70,239,0.18),transparent_30%),radial-gradient(circle_at_bottom,rgba(99,102,241,0.18),transparent_35%),linear-gradient(to_bottom_right,#0b1020,#111827,#09090b)]',
  ember: 'bg-[radial-gradient(circle_at_top_left,rgba(251,146,60,0.18),transparent_30%),radial-gradient(circle_at_top_right,rgba(239,68,68,0.18),transparent_30%),radial-gradient(circle_at_bottom,rgba(245,158,11,0.18),transparent_35%),linear-gradient(to_bottom_right,#1a0f0a,#22110a,#0c0a09)]',
  synth: 'bg-[radial-gradient(circle_at_top_left,rgba(168,85,247,0.18),transparent_30%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_30%),radial-gradient(circle_at_bottom,rgba(236,72,153,0.18),transparent_35%),linear-gradient(to_bottom_right,#09090b,#141226,#0f172a)]'
};

function buildCommand(key, mode) {
  return {
    cli: `keyboard-tool press --code ${key.code} --label "${key.label}" --layout ${mode}`,
    api: {
      tool: 'keyboard.press',
      key_code: key.code,
      key_label: key.label,
      layout: mode,
      ts: new Date().toISOString()
    }
  };
}

function KeyButton({ keyData, pressed, onPress, theme, compact }) {
  const width = keyData.width || 1;
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onMouseDown={() => onPress(keyData)}
      className={`relative rounded-2xl border bg-gradient-to-br ${theme} shadow-xl select-none overflow-hidden transition-all ${pressed ? 'translate-y-[1px] scale-[0.98] ring-2 ring-cyan-300/70 shadow-cyan-300/30' : 'hover:scale-[1.01]'} ${compact ? 'h-12 text-sm' : 'h-14 text-base'}`}
      style={{ flex: width }}
    >
      <div className="absolute inset-0 opacity-40 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.18),transparent)]" />
      <div className="relative flex h-full w-full items-center justify-center font-semibold tracking-wide">
        {keyData.label}
      </div>
      {pressed && (
        <div className="absolute inset-0 border-2 border-cyan-200/70 rounded-2xl shadow-[0_0_22px_rgba(34,211,238,0.65)]" />
      )}
    </motion.button>
  );
}

export default function AICommandKeyboardPrototype() {
  const [layout, setLayout] = useState('computer');
  const [pressedKeys, setPressedKeys] = useState({});
  const [eventLog, setEventLog] = useState([]);
  const [theme, setTheme] = useState('neon');
  const [rgb, setRgb] = useState('aurora');
  const [shadowText, setShadowText] = useState('');
  const [filter, setFilter] = useState('');
  const [showApi, setShowApi] = useState(true);

  const currentRows = layout === 'phone' ? PHONE_ROWS : KEY_ROWS;
  const compact = layout === 'phone';

  const handlePress = (key) => {
    const payload = buildCommand(key, layout);
    setPressedKeys((prev) => ({ ...prev, [key.code]: true }));
    setShadowText((prev) => `${prev}${key.label === 'Space' ? ' ' : key.label}`.slice(-120));
    setEventLog((prev) => [
      {
        id: `${key.code}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        key,
        payload
      },
      ...prev
    ].slice(0, 40));

    window.setTimeout(() => {
      setPressedKeys((prev) => {
        const next = { ...prev };
        delete next[key.code];
        return next;
      });
    }, 160);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      const label = e.key === ' ' ? 'Space' : e.key.length === 1 ? e.key.toUpperCase() : e.key;
      handlePress({ label, code: e.code || e.key });
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [layout]);

  const filteredLog = useMemo(() => {
    return eventLog.filter((entry) => {
      const hay = `${entry.key.label} ${entry.key.code} ${entry.payload.cli}`.toLowerCase();
      return hay.includes(filter.toLowerCase());
    });
  }, [eventLog, filter]);

  const stats = {
    total: eventLog.length,
    distinct: new Set(eventLog.map((e) => e.key.code)).size,
    active: Object.keys(pressedKeys).length
  };

  return (
    <div className={`min-h-screen text-white ${rgbThemes[rgb]} p-4 md:p-8`}>
      <div className="max-w-7xl mx-auto grid gap-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="grid gap-4 md:grid-cols-[1.35fr_0.65fr]">
          <Card className="bg-black/30 border-white/10 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-2xl flex items-center gap-2"><KeyboardIcon className="w-6 h-6" /> AI Command Keyboard</CardTitle>
                  <p className="text-sm text-zinc-300 mt-1">Clickable GUI keyboard with per-key CLI/API commands, phone/computer resize modes, live pressed-key shadowing, themeable keycaps, and RGB-style stage lighting.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="secondary" className={`rounded-2xl ${layout === 'phone' ? 'ring-2 ring-cyan-300' : ''}`} onClick={() => setLayout('phone')}>
                    <Smartphone className="w-4 h-4 mr-2" /> Phone
                  </Button>
                  <Button variant="secondary" className={`rounded-2xl ${layout === 'computer' ? 'ring-2 ring-cyan-300' : ''}`} onClick={() => setLayout('computer')}>
                    <Monitor className="w-4 h-4 mr-2" /> Computer
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-2 flex items-center gap-2"><Palette className="w-4 h-4" /> Keycaps</div>
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(keycapThemes).map((name) => (
                      <Button key={name} variant="secondary" className={`rounded-xl ${theme === name ? 'ring-2 ring-cyan-300' : ''}`} onClick={() => setTheme(name)}>{name}</Button>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-2 flex items-center gap-2"><Zap className="w-4 h-4" /> RGB Mode</div>
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(rgbThemes).map((name) => (
                      <Button key={name} variant="secondary" className={`rounded-xl ${rgb === name ? 'ring-2 ring-cyan-300' : ''}`} onClick={() => setRgb(name)}>{name}</Button>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-2 flex items-center gap-2"><Eye className="w-4 h-4" /> Live Shadow</div>
                  <div className="min-h-[52px] rounded-xl bg-black/40 border border-white/10 p-3 text-cyan-200 font-mono break-all">
                    {shadowText || 'Press keys or click the GUI keyboard…'}
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-black/25 p-3 md:p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <div className="grid gap-2">
                  {currentRows.map((row, idx) => (
                    <div key={idx} className="flex gap-2">
                      {row.map((keyData) => (
                        <KeyButton
                          key={`${keyData.code}-${keyData.label}`}
                          keyData={keyData}
                          pressed={!!pressedKeys[keyData.code]}
                          onPress={handlePress}
                          theme={keycapThemes[theme]}
                          compact={compact}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/30 border-white/10 backdrop-blur-xl rounded-3xl shadow-2xl">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2"><TerminalSquare className="w-5 h-5" /> Output + Control Surface</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
                  <div className="text-xs text-zinc-400 uppercase tracking-[0.2em]">Events</div>
                  <div className="text-2xl font-bold">{stats.total}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
                  <div className="text-xs text-zinc-400 uppercase tracking-[0.2em]">Distinct</div>
                  <div className="text-2xl font-bold">{stats.distinct}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
                  <div className="text-xs text-zinc-400 uppercase tracking-[0.2em]">Active</div>
                  <div className="text-2xl font-bold">{stats.active}</div>
                </div>
              </div>

              <div className="flex gap-2">
                <Input
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  placeholder="Filter command history"
                  className="rounded-2xl bg-white/5 border-white/10"
                />
                <Button variant="secondary" className="rounded-2xl" onClick={() => setShowApi((v) => !v)}>
                  <Wifi className="w-4 h-4 mr-2" /> {showApi ? 'API On' : 'CLI Only'}
                </Button>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/35 p-3 max-h-[500px] overflow-auto space-y-3">
                {filteredLog.length === 0 ? (
                  <div className="text-zinc-400 text-sm">No command events yet.</div>
                ) : (
                  filteredLog.map((entry) => (
                    <motion.div key={entry.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2">
                          <Badge className="rounded-xl bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/20">{entry.key.label}</Badge>
                          <Badge className="rounded-xl bg-fuchsia-500/20 text-fuchsia-200 hover:bg-fuchsia-500/20">{entry.key.code}</Badge>
                        </div>
                        <div className="text-[11px] text-zinc-400">AI-callable event</div>
                      </div>
                      <div className="font-mono text-xs md:text-sm text-emerald-300 break-all rounded-xl bg-black/40 border border-white/5 p-2">
                        {entry.payload.cli}
                      </div>
                      {showApi && (
                        <pre className="mt-2 text-[11px] text-zinc-300 whitespace-pre-wrap break-all rounded-xl bg-black/30 border border-white/5 p-2">{JSON.stringify(entry.payload.api, null, 2)}</pre>
                      )}
                    </motion.div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="grid md:grid-cols-3 gap-4">
          <Card className="bg-black/25 border-white/10 rounded-3xl">
            <CardHeader><CardTitle className="text-lg">Native-ready architecture</CardTitle></CardHeader>
            <CardContent className="text-sm text-zinc-300 leading-6">
              This UI can be wrapped for Windows, macOS, Linux, and mobile with a shared event schema. Each key emits a normalized command object so an AI agent can call it like a tool, while human users still drive it by mouse or real keyboard.
            </CardContent>
          </Card>
          <Card className="bg-black/25 border-white/10 rounded-3xl">
            <CardHeader><CardTitle className="text-lg">Good next additions</CardTitle></CardHeader>
            <CardContent className="text-sm text-zinc-300 leading-6">
              Macro layers, programmable hold/repeat timing, keycap pack imports, per-app profiles, MIDI/gamepad triggers, websocket/localhost bridge, and accessibility modes would all fit this design cleanly.
            </CardContent>
          </Card>
          <Card className="bg-black/25 border-white/10 rounded-3xl">
            <CardHeader><CardTitle className="text-lg">AI tool path</CardTitle></CardHeader>
            <CardContent className="text-sm text-zinc-300 leading-6">
              The clean abstraction is a local service exposing keyboard.press, keyboard.combo, keyboard.type, and keyboard.set_layout. That keeps the GUI visual and native while giving any agent a deterministic input tool surface.
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
