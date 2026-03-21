import { Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import './App.scss';
import { NotFoundPage } from './components/NotFoundPage';
import { CatalogPage } from './components/CatalogPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/Home/HomePage';

export const App = () => (
  <div className="App">
    <h1 hidden>Product Catalog</h1>
    <Navbar />

    <main className="App-content">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/catalog/:category/:page"
          element={<CatalogPage />}
        ></Route>
        <Route path="/"></Route>
        <Route path="/"></Route>
        <Route path="/*" element={<NotFoundPage />} />
      </Routes>
    </main>

    <Footer />
  </div>
);
