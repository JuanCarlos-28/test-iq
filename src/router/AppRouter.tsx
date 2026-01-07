import { Route, Routes } from 'react-router-dom';
import { AutosSegundaManoRoutes } from '../AutosSegundaMano/routes/AutosSegundaManoRoutes';

export const AppRouter = () => {
  return (
    <>
      <Routes>
        <Route path="/*" element={<AutosSegundaManoRoutes />} />
      </Routes>
    </>
  );
};
