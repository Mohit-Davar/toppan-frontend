import { HashRouter as Router, Route, Routes } from 'react-router-dom';

import { Navbar } from '@/components/Navbar';
import { AlertsPage } from '@/pages/alerts/Index';
import { HomePage } from '@/pages/home/Index';
import { RecordsPage } from '@/pages/records/Index';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/records" element={<RecordsPage />} />
        <Route path="/alerts" element={<AlertsPage />} />
      </Routes>
    </Router>
  );
}

export default App;