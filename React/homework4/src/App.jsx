import { Route, Routes } from 'react-router-dom';
import './App.css';
import DefaultLayout from './app/layouts/DefaultLayout';
import StopwatchInsertPage from './features/stopwatch/pages/StopwatchInsertPage';
import StopwatchListPage from './features/stopwatch/pages/StopwatchListPage';

function App() {
  return (
    <>
      <Routes>
        <Route path="/*" element={<DefaultLayout />}>
          <Route index element={<h1>HOME PAGE</h1>} />

          <Route path="stopwatch/*">
            <Route path="insert" element={<StopwatchInsertPage />} />
            <Route path="list" element={<StopwatchListPage />} />
          </Route>

          <Route path="*" element={<h1>ERROR PAGE</h1>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
