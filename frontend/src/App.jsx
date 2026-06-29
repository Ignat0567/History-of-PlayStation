import React, { useEffect, useRef, useState } from 'react';

const L = {
  en: {
    hdr: 'TECHNICAL SPECIFICATIONS',
    lbl: ['Sold', 'CPU', 'RAM', 'GPU', 'Media', 'Peak Sales'],
    val: [
      ['102 million',    'R3000 32-bit RISC @ 33 MHz',           '2 MB',           '1.5 million polygons/s',     'CD-ROM',      '1998'],
      ['155 million',    'Emotion Engine 128-bit @ 294 MHz',     '32 MB',          'Graphics Synthesizer 147 MHz','DVD',         '2005'],
      ['87 million',     'Cell BE 8-core @ 3.2 GHz',             '256 MB',         'RSX @ 550 MHz',               'Blu-ray',     '2010'],
      ['117 million',    'AMD Jaguar 8-core @ 1.6 GHz',          '8 GB GDDR5',     'AMD Radeon 1.84 TFLOPS',      'Blu-ray/HDD', '2017'],
      ['59 million',     'AMD Zen 2 8-core @ 3.5 GHz',           '16 GB GDDR6',    'AMD RDNA 2 10.3 TFLOPS',      'SSD 825 GB',  '2023'],
    ],
    desc: [
      'The first Sony console that changed the gaming world.',
      'The best-selling console in history.',
      'The era of HD gaming and PlayStation Network.',
      'Dominance in its generation.',
      'Lightning-fast loading and haptic feedback.',
    ],
    ft1: '3D models from Sketchfab · CC Attribution-NonCommercial',
    ft2: 'Scroll up to start over',
  },
  ru: {
    hdr: 'ТЕХНИЧЕСКИЕ ХАРАКТЕРИСТИКИ',
    lbl: ['Продано', 'CPU', 'RAM', 'GPU', 'Носитель', 'Пик продаж'],
    val: [
      ['102 млн',            'R3000 32-bit RISC @ 33 МГц',          '2 MB',         '1,5 млн полигонов/с',     'CD-ROM',       '1998 год'],
      ['155 млн',            'Emotion Engine 128-bit @ 294 МГц',    '32 MB',        'Graphics Synthesizer 147 МГц','DVD',       '2005 год'],
      ['87 млн',             'Cell BE 8-яд. @ 3,2 ГГц',             '256 MB',       'RSX @ 550 МГц',            'Blu-ray',      '2010 год'],
      ['117 млн',            'AMD Jaguar 8-яд. @ 1,6 ГГц',          '8 GB GDDR5',   'AMD Radeon 1.84 TFLOPS',   'Blu-ray / HDD','2017 год'],
      ['59 млн',             'AMD Zen 2 8-яд. @ 3,5 ГГц',           '16 GB GDDR6',  'AMD RDNA 2 10.3 TFLOPS',   'SSD 825 GB',   '2023 год'],
    ],
    desc: [
      'Первая консоль Sony, изменившая мир игр.',
      'Самая продаваемая консоль в истории.',
      'Эра HD-гейминга и PlayStation Network.',
      'Доминирование в поколении.',
      'Молниеносная загрузка и тактильная обратная связь.',
    ],
    ft1: '3D-модели со Sketchfab · Лицензия CC Attribution-NonCommercial',
    ft2: 'Скролльте вверх чтобы начать заново',
  },
  de: {
    hdr: 'TECHNISCHE DATEN',
    lbl: ['Verkauft', 'CPU', 'RAM', 'GPU', 'Medium', 'Rekord'],
    val: [
      ['102 Millionen',    'R3000 32-Bit-RISC @ 33 MHz',          '2 MB',          '1,5 Millionen Polygone/s',  'CD-ROM',      '1998'],
      ['155 Millionen',    'Emotion Engine 128-Bit @ 294 MHz',    '32 MB',         'Graphics Synthesizer 147 MHz','DVD',       '2005'],
      ['87 Millionen',     'Cell BE 8-Kern @ 3,2 GHz',           '256 MB',        'RSX @ 550 MHz',             'Blu-ray',     '2010'],
      ['117 Millionen',    'AMD Jaguar 8-Kern @ 1,6 GHz',        '8 GB GDDR5',    'AMD Radeon 1,84 TFLOPS',    'Blu-ray/HDD', '2017'],
      ['59 Millionen',     'AMD Zen 2 8-Kern @ 3,5 GHz',         '16 GB GDDR6',   'AMD RDNA 2 10,3 TFLOPS',    'SSD 825 GB',  '2023'],
    ],
    desc: [
      'Die erste Sony-Konsole, die die Spielwelt veränderte.',
      'Die meistverkaufte Konsole der Geschichte.',
      'Die Ära des HD-Gamings und PlayStation Network.',
      'Dominanz in ihrer Generation.',
      'Blitzschnelles Laden und haptisches Feedback.',
    ],
    ft1: '3D-Modelle von Sketchfab · CC Attribution-NonCommercial',
    ft2: 'Nach oben scrollen zum Neustart',
  },
};

const CONSOLES = [
  { name: 'PlayStation',   gen: 'PS1', year: 1994, color: '#003087' },
  { name: 'PlayStation 2', gen: 'PS2', year: 2000, color: '#000' },
  { name: 'PlayStation 3', gen: 'PS3', year: 2006, color: '#C0C0C0' },
  { name: 'PlayStation 4', gen: 'PS4', year: 2013, color: '#1a1a3e' },
  { name: 'PlayStation 5', gen: 'PS5', year: 2020, color: '#fff' },
];

const P = 'autostart=1&autospin=0.3&spin_icon=0&ui_hint=0&ui_controls=0&ui_infos=0&ui_watermark=0&ui_help=0&ui_settings=0&ui_annotations=0&ui_stop=0&ui_vr=0';
const EMBEDS = [
  `https://sketchfab.com/models/cde3de80e796410791b365d2f13c92e6/embed?${P}`,
  `https://sketchfab.com/models/8c992e9f5c86496ca7bd7dfe109d3cc2/embed?${P}`,
  `https://sketchfab.com/models/11306cddea7440a6929f3f2c00c38072/embed?${P}`,
  `https://sketchfab.com/models/db08563414cf4bfdbdd1f40074b869b3/embed?${P.replace('autospin=0.3','autospin=-0.3')}`,
  `https://sketchfab.com/models/1852da57f23d4ad19221d4f8d65dea6b/embed?${P}`,
];

function StatCard({ label, value, delay, active }) {
  return (
    <div style={{
      opacity: active ? 1 : 0,
      transform: active ? 'translateX(0)' : 'translateX(40px)',
      transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      padding: '10px 0',
    }}>
      <div style={{ fontSize: '11px', color: '#666', letterSpacing: '2px', marginBottom: '2px' }}>{label}</div>
      <div style={{ fontSize: '15px', color: '#eee', fontWeight: 600 }}>{value}</div>
    </div>
  );
}

function Section({ c, embed, active, lang }) {
  const t = L[lang];
  const idx = CONSOLES.indexOf(c);
  return (
    <section style={{
      position: 'relative', width: '100vw', height: '100vh',
      overflow: 'hidden', fontFamily: 'Arial, sans-serif',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: active
          ? `linear-gradient(135deg, ${c.color}22, #0a0a1a 60%)`
          : '#0a0a1a',
        transition: 'background 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
      }} />
      <iframe
        title={c.name} src={embed}
        width="100%" height="100%" frameBorder="0"
        allow="autoplay; fullscreen"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.15) 40%, transparent 60%)',
      }} />

      <div style={{
        position: 'absolute', bottom: '8%', left: '5%', zIndex: 2, maxWidth: '500px',
        pointerEvents: 'none',
        opacity: active ? 1 : 0,
        transform: active ? 'translateY(0)' : 'translateY(60px)',
        transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
      }}>
        <div style={{
          fontSize: '14px', color: c.color, letterSpacing: '4px', marginBottom: '8px', fontWeight: 600,
          opacity: active ? 1 : 0,
          transform: active ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
        }}>
          {c.gen} · {c.year}
        </div>
        <h2 style={{
          fontSize: 'clamp(28px, 5vw, 56px)', fontWeight: 900, margin: '0 0 12px', lineHeight: 1.1, color: '#fff',
          opacity: active ? 1 : 0,
          transform: active ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
        }}>{c.name}</h2>
        <p style={{
          color: '#ccc', fontSize: '16px', margin: 0, lineHeight: 1.5,
          opacity: active ? 1 : 0,
          transform: active ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
        }}>{t.desc[idx]}</p>
      </div>

      <div style={{
        position: 'absolute', right: '5%', top: '50%', transform: 'translateY(-50%)',
        zIndex: 2, width: '280px',
        pointerEvents: 'none',
      }}>
        <div style={{
          background: 'rgba(10,10,26,0.75)',
          backdropFilter: 'blur(12px)',
          borderRadius: '12px',
          padding: '24px 28px',
          border: '1px solid rgba(255,255,255,0.06)',
          opacity: active ? 1 : 0,
          transform: active ? 'translateX(0) scale(1)' : 'translateX(60px) scale(0.95)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s',
        }}>
          <div style={{
            fontSize: '10px', color: c.color, letterSpacing: '3px', marginBottom: '16px', fontWeight: 700,
          }}>{t.hdr}</div>
          {t.lbl.map((l, i) => (
            <StatCard key={l} label={l} value={t.val[idx][i]} delay={0.25 + i * 0.08} active={active} />
          ))}
        </div>
      </div>
    </section>
  );
}

const LANGS = ['en', 'ru', 'de'];

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lang, setLang] = useState('en');
  const refs = useRef([]);
  const t = L[lang];

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActiveIndex(Number(entry.target.dataset.index));
        }
      }
    }, { threshold: 0.25 });
    refs.current.forEach((s) => { if (s) observer.observe(s); });
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ height: '100vh', overflowY: 'scroll', background: '#0a0a1a' }}>
      <div style={{
        position: 'fixed', top: '20px', right: '24px', zIndex: 30,
        display: 'flex', gap: '4px',
      }}>
        {LANGS.map((l) => (
          <button key={l} onClick={() => setLang(l)} style={{
            padding: '6px 12px', fontSize: '12px', fontWeight: 700, letterSpacing: '1px',
            color: lang === l ? '#fff' : '#666',
            background: lang === l ? 'rgba(255,255,255,0.1)' : 'transparent',
            border: `1px solid ${lang === l ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: '6px', cursor: 'pointer',
            transition: 'all 0.3s ease',
          }}>{l.toUpperCase()}</button>
        ))}
      </div>

      <nav style={{
        position: 'fixed', top: '50%', right: '24px', transform: 'translateY(-50%)',
        zIndex: 20, display: 'flex', flexDirection: 'column', gap: '14px',
      }}>
        {CONSOLES.map((c, i) => (
          <button key={c.name} onClick={() => {
            refs.current[i]?.scrollIntoView({ behavior: 'smooth' });
          }} style={{
            width: activeIndex === i ? '14px' : '8px',
            height: activeIndex === i ? '14px' : '8px',
            borderRadius: '50%',
            border: `2px solid ${c.color}`,
            background: activeIndex === i ? c.color : 'transparent',
            cursor: 'pointer',
            transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            padding: 0,
          }} />
        ))}
      </nav>

      {CONSOLES.map((c, i) => (
        <div
          key={c.name}
          ref={(el) => refs.current[i] = el}
          data-index={i}
        >
          <Section c={c} embed={EMBEDS[i]} active={i === activeIndex} lang={lang} />
        </div>
      ))}

      <footer style={{
        height: '60vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        color: '#444', fontFamily: 'Arial',
      }}>
        <p style={{ fontSize: '12px', letterSpacing: '2px' }}>{t.ft1}</p>
        <p style={{ fontSize: '11px', marginTop: '8px' }}>{t.ft2}</p>
      </footer>
    </div>
  );
}
