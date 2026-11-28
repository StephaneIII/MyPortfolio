import { Navigate, Route, Routes } from 'react-router-dom';
import LandingPage from './Pages/LandingPage';
import MyCV from './Pages/MyCV';
import AnbefalingsbrevTime2web from './Pages/AnbefalingsbrevTime2web';
import SchengenRideProject from './Pages/SchengenRideProject';
import GenbrugficationProject from './Pages/GenbrugficationProject';
import LanguageSelector from './LanguageSelector';

function App() {
  return (
    <>
      <LanguageSelector />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/mycv" element={<MyCV />} />
        <Route path="/anbefalingsbrev" element={<AnbefalingsbrevTime2web />} />
        <Route path="/schengenride" element={<SchengenRideProject />} />
        <Route path="/genbrugfication" element={<GenbrugficationProject />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
