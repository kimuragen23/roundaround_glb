import VideoBanner from './components/VideoBanner';
import ProductShowcase from './components/ProductShowcase';
import './App.css';

function App() {
  return (
    <div className="app">
      <VideoBanner />
      <ProductShowcase />
      <footer className="footer">
        <p>© 2026 Round Around — All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
