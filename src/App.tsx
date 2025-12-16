import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom'; // Используем HashRouter
import { Container } from 'react-bootstrap';
import { Provider } from 'react-redux';
import { store } from './store/store';
import Navbar from './components/Navbar';
import Breadcrumbs from './components/Breadcrumbs';
import Home from './pages/Home';
import PopulationsList from './pages/PopulationsList';
import PopulationDetail from './pages/PopulationDetail';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <Navbar />
          <Container fluid className="main-container">
            <Breadcrumbs />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/populations" element={<PopulationsList />} />
              <Route path="/populations/:id" element={<PopulationDetail />} />
            </Routes>
          </Container>
        </div>
      </Router>
    </Provider>
  );
}

export default App;