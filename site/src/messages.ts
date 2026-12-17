import type { LiveExpression } from 'mesh-avatar';

interface Messages {
  expressions: Record<LiveExpression, string>;
  mouthStyle: string;
  mouthStyleHint: string;
  customMouthStyle: string;
  mouthStyles: Record<'calm' | 'default' | 'lively' | 'subtle' | 'big', string>;
  pointerHint: string;
  expressionHint: string;
  loading: string;
  loadFailed: string;
  copy: string;
  copied: string;
  copySucceeded: string;
  copyFailed: string;
}

const messages: Record<'en' | 'ja' | 'ko', Messages> = {
  en: {
    expressions: {
      neutral: 'Neutral', smile: 'Smile', shy: 'Shy', surprise: 'Surprise',
      halfLidded: 'Half-lidded', angry: 'Angry', sad: 'Sad', wink: 'Wink',
    },
    mouthStyle: 'Mouth style',
    mouthStyleHint: 'Choose a style, then animate the text below to compare.',
    customMouthStyle: 'Custom',
    mouthStyles: { calm: 'Relaxed', default: 'Standard', lively: 'Snappy', subtle: 'Subtle', big: 'Expressive' },
    pointerHint: 'Move your pointer and she turns to face it.',
    expressionHint: 'Pick an expression to try it.',
    loading: 'Loading the live preview…',
    loadFailed: 'The live preview couldn’t load. Try reloading in a browser with WebGL enabled. You can still explore the project on GitHub or npm.',
    copy: 'Copy',
    copied: 'Copied',
    copySucceeded: 'Copied to clipboard.',
    copyFailed: 'Copy wasn’t available. The code is selected; use your browser’s copy command.',
  },
  ja: {
    expressions: {
      neutral: '通常', smile: '笑顔', shy: '照れ', surprise: '驚き',
      halfLidded: '半目', angry: '怒り', sad: '悲しみ', wink: 'ウインク',
    },
    mouthStyle: '口の動きのタイプ',
    mouthStyleHint: 'タイプを選んで、下の文章で口の動きを試せます。',
    customMouthStyle: 'カスタム',
    mouthStyles: { calm: 'ゆったり', default: '標準', lively: 'キビキビ', subtle: '控えめ', big: 'はっきり' },
    pointerHint: 'ポインターを動かすと、その方向へ顔を向けます。',
    expressionHint: 'ボタンで表情を切り替えられます。',
    loading: 'プレビューを読み込んでいます…',
    loadFailed: 'プレビューを読み込めませんでした。WebGL が使えるブラウザで再読み込みしてください。プロジェクトの詳細は GitHub や npm でも確認できます。',
    copy: 'コピー',
    copied: 'コピー済み',
    copySucceeded: 'クリップボードにコピーしました。',
    copyFailed: 'コピーできませんでした。コードを選択したので、ブラウザのコピー操作を使ってください。',
  },
  ko: {
    expressions: { neutral: '기본', smile: '미소', shy: '수줍음', surprise: '놀람', halfLidded: '반쯤 감은 눈', angry: '화남', sad: '슬픔', wink: '윙크' },
    mouthStyles: { calm: '느긋하게', default: '기본', lively: '경쾌하게', subtle: '잔잔하게', big: '뚜렷하게' },
  mouthStyle: "입 모양 스타일",
  mouthStyleHint: "스타일을 고르고 아래 글로 움직임을 비교해 보세요.",
  customMouthStyle: "사용자 설정",
  pointerHint: "포인터를 움직이면 미코가 그쪽을 바라봅니다.",
  expressionHint: "버튼을 눌러 표정을 바꿔 보세요.",
  loading: "실시간 미리보기를 불러오는 중…",
  loadFailed: "미리보기를 불러오지 못했습니다. WebGL이 켜진 브라우저에서 새로고침하세요. 프로젝트는 GitHub와 npm에서도 볼 수 있습니다.",
  copy: "복사",
  copied: "복사됨",
  copySucceeded: "클립보드에 복사했습니다.",
  copyFailed: "자동으로 복사하지 못했습니다. 선택된 코드를 브라우저의 복사 기능으로 복사하세요.",
  },
};

const pageLanguage = document.documentElement.lang.split('-')[0];
export const language = pageLanguage === 'ja' || pageLanguage === 'ko' ? pageLanguage : 'en';
export const copy = messages[language];
