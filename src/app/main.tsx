import { render } from 'preact';
import { App } from './App';
import './stili.css';

render(<App />, document.getElementById('app')!);
performance.mark('app-pronta');
