import { Route, Routes } from 'react-router-dom';
import { HomePage } from '../pages/HomePage';
import { Navbar } from '../components/NavBar';
import { ListadoAutosPage } from '../pages/ListadoAutosPage';
import { DetalleAutoPage } from '../pages/DetalleAutoPage';
import { ComoFuncionaPage } from '../pages/ComoFuncionaPage';

export const AutosSegundaManoRoutes = () => {
  return (
    <>
      {/* Aqui va el NavbarComponent */}
      <Navbar />

      <div className="pt-16 min-h-screen bg-gray-100">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/autos" element={<ListadoAutosPage />} />
          <Route path="/autos/:id" element={<DetalleAutoPage />} />
          <Route path="/como-funciona" element={<ComoFuncionaPage />} />
        </Routes>
      </div>

      {/* Aqui va el FooterComponent */}
    </>
  );
};
