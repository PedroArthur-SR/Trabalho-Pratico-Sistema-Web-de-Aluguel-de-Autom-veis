import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import RotaProtegida from './routes/RotaProtegida';
import Inicio from './pages/Inicio';
import LoginPage from './pages/LoginPage';
import CadastroPage from './pages/CadastroPage';
import PerfilPage from './pages/PerfilPage';
import ClientesPage from './pages/ClientesPage';

function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/cadastro" element={<CadastroPage />} />
          <Route
            path="/perfil"
            element={
              <RotaProtegida perfis={['Cliente']}>
                <PerfilPage />
              </RotaProtegida>
            }
          />
          <Route
            path="/clientes"
            element={
              <RotaProtegida perfis={['Agente']}>
                <ClientesPage />
              </RotaProtegida>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}

export default App;