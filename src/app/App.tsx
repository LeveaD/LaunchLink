import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { AppRouter } from './router';

export function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}

export default App;

