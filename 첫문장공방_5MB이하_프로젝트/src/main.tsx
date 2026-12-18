import './index.css';
import { initWriterPlatform } from './appController';

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initWriterPlatform);
} else {
  initWriterPlatform();
}
