import type { CSSProperties } from 'react';
import { codeToTokens, type ThemeRegistrationRaw } from 'shiki';
import styles from './animated-code-sample.module.css';

const CODE_SAMPLE = `const developer = {
  name: 'Oksana Trygub',
  role: 'Full Stack Developer',
  experience: '5+ years',

  stack: {
    frontend: [
      'React', 'TypeScript',
      'Next.js'
    ],
    backend: [
      'Node.js', 'NestJS',
      'Express.js'
    ],
  },

  principles: [
    'Clean Architecture',
    'SOLID', 'DRY', 'KISS'
  ],

  availableForWork: true,
} as const;`;

const codeTheme: ThemeRegistrationRaw = {
  name: 'aurora',
  type: 'dark',
  fg: 'var(--color-code-muted)',
  settings: [
    { settings: { foreground: 'var(--color-code-muted)' } },
    { scope: ['string'], settings: { foreground: 'var(--color-code-string)' } },
    {
      scope: ['meta.object-literal.key'],
      settings: { foreground: 'var(--color-code-property)' },
    },
    {
      scope: ['punctuation.separator'],
      settings: { foreground: 'var(--color-code-muted)' },
    },
    { scope: ['keyword', 'storage'], settings: { foreground: 'var(--color-code-keyword)' } },
    {
      scope: ['variable.other.constant', 'constant.language'],
      settings: { foreground: 'var(--color-code-name)' },
    },
  ],
};

const TYPING_DELAY = 500;
const TYPING_DURATION = 9000;

async function typedLines() {
  const { tokens } = await codeToTokens(CODE_SAMPLE, { lang: 'typescript', theme: codeTheme });
  const codeLines = CODE_SAMPLE.split('\n');
  const msPerCharacter = TYPING_DURATION / codeLines.join('').length;
  let typedCharacters = 0;

  return codeLines.map(({ length }, index) => {
    const style = {
      '--line-length': length,
      '--line-delay': `${Math.round(TYPING_DELAY + typedCharacters * msPerCharacter)}ms`,
      '--line-duration': `${Math.round(length * msPerCharacter)}ms`,
    } as CSSProperties;
    typedCharacters += length;

    return { tokens: tokens[index] ?? [], style };
  });
}

const windowControls = [
  { label: 'Close', className: 'bg-code-keyword' },
  { label: 'Minimize', className: 'bg-code-string' },
  { label: 'Zoom', className: 'bg-code-property' },
] as const;

export async function AnimatedCodeSample() {
  const lines = await typedLines();

  return (
    <div className="relative mx-auto w-full max-w-[36rem]">
      <div
        role="region"
        aria-label="TypeScript example, developer.ts"
        className="overflow-hidden rounded-[16px] border bg-code-background glass"
      >
        <div className="relative flex h-10 items-center border-b border-line px-4">
          <div className="flex items-center gap-2" aria-hidden="true">
            {windowControls.map((windowControl) => (
              <span
                key={windowControl.label}
                className={`size-3 rounded-full ${windowControl.className}`}
              />
            ))}
          </div>
          <p className="pointer-events-none absolute inset-x-0 text-center font-mono text-[13px] text-code-muted">
            developer.ts
          </p>
        </div>
        <pre className={styles.code}>
          <code>
            {lines.map((line, lineIndex) => (
              <span key={lineIndex} className={styles.line} style={line.style}>
                <span className={styles.text}>
                  {line.tokens.map((token) => (
                    <span key={token.offset} style={{ color: token.color }}>
                      {token.content}
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </code>
        </pre>
        <div className="flex h-7 items-center justify-between border-t border-line px-3 font-mono text-[11px] text-code-muted">
          <span>TypeScript</span>
          <span>UTF-8</span>
        </div>
      </div>
    </div>
  );
}
