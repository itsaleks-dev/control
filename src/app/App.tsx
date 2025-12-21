import { Routes, Route } from 'react-router-dom';

import { AppLayout } from '@/app/layouts/AppLayout';

function HomePage() {
  return <div>HOME PAGE</div>;
}

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
      </Route>
    </Routes>
  );
}

export default App;
