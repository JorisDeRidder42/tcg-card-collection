import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from './pages/ProtectedRoute';
import Fault from './pages/fault';
import Home from './pages/Home';
import Login from './pages/Login';
import SavedCardsPage from './pages/SavedCardsPage';
import StyleGuide from './pages/StyleGuide';
import CardDetail from './components/Card/CardDetail';
import SetDetail from './pages/setDetail';
import Friends from './pages/Friends';
import SearchPage from './pages/SearchPage';

const Routing = () => {
  return (
    <Routes>
      <Route
        exact
        path="/"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route path={'/card/:id'} element={<CardDetail />} />
      <Route path={'/login'} element={<Login />} />
      <Route path={'/saved'} element={<SavedCardsPage />} />
      <Route path={'/styleguide'} element={<StyleGuide />} />
      <Route path={'/sets/:setId'} element={<SetDetail />} />
      <Route path={'/friends'} element={<Friends />} />
      <Route path={'/search'} element={<SearchPage />} />
      <Route path={'*'} element={<Fault />} />
    </Routes>
  );
};

export default Routing;
