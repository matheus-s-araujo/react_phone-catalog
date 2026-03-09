import { Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import './App.scss';
import { NotFoundPage } from './components/NotFoundPage';
import { PhonesPage } from './components/PhonesPage';
import { Footer } from './components/Footer';

export const App = () => (
  <div className="App">
    <h1 hidden>Product Catalog</h1>
    <Navbar />

    <div className="App-content">
      <Routes>
        <Route path="/"></Route>
        <Route path="/phones" element={<PhonesPage />}></Route>
        <Route path="/"></Route>
        <Route path="/"></Route>
        <Route path="/*" element={<NotFoundPage />} />
      </Routes>
    </div>

    <Footer />
  </div>
);
