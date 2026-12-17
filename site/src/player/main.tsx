import { createRoot } from 'react-dom/client';
import '../../../src/live/live.css';
import './player.css';
import { PlayerApp } from './PlayerApp';

const lang = document.documentElement.lang;
const language = lang === 'ja' || lang === 'ko' ? lang : 'en';
createRoot(document.getElementById('root')!).render(<PlayerApp language={language} />);
