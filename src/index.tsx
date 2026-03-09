import { createRoot } from 'react-dom/client';
import { App } from './App';
import { HashRouter as Router } from 'react-router-dom';

const Root = () => (
  <Router>
    <App />
  </Router>
);

const root = createRoot(document.getElementById('root') as HTMLElement);

root.render(<Root />);
