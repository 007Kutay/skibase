import Dashboard from './Dashboard';
import { I18nProvider } from './i18n.js';

function App() {
  return <I18nProvider><Dashboard /></I18nProvider>;
}

export default App;
