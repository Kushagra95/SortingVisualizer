import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Homepage from './Pages/Homepage/Homepage';
import Implementation from './Pages/Implementation/Implementation';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/implementation/:algorithmId" element={<Implementation />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
