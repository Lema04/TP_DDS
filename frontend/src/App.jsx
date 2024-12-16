import './App.css'
import { Menu } from './components/Inicio/Menu';
import { Navbar } from './components/Inicio/Navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ConsultaTarifas } from './components/Consulta/ListaTarifas/ConsultaTarifas';
import { RegistrarTarifa } from './components/Registro/RegistroTarifas';
import { ModificarTarifas } from './components/Modificar/ModificarTarifas/ModificarTarifas';
import { ConsultaDestinos } from './components/Consulta/ListaDestinos/ConsultaDestinos';
import { RegistrarDestinos } from './components/Registro/RegistrarDestinos';
import { ModificarDestinos } from './components/Modificar/ModificarDestinos/ModificarDestinos';
import { ListaAviones } from './components/Consulta/ListaAviones/ListaAviones';
import RegistrarAvion from './components/Registro/RegistrarAvion';
import ModificarAvion from './components/Modificar/ModificarAvion/ModificarAvion';
import { ListaModelos } from './components/Consulta/ModelosAviones/ListaModelos';
import RegistrarModelo from './components/Registro/RegistroModelos';
import ModificarModelo from './components/Modificar/ModificarModelo';
import {ConsultaAeropuertos} from './components/Consulta/ConsultaAeropuertos';
import RegistroAeropuerto from './components/Registro/RegistroAeropuerto';
import ModificaAeropuerto from './components/Modificar/ModificaAeropuertos';
import {ConsultaEmpleado} from './components/Consulta/ConsultaEmpleado';
import RegistroEmpleado from './components/Registro/RegistroEmpleado';
import ModificaEmpleado from './components/Modificar/ModificaEmpleado';
import { RegistrarMatriculas } from './components/Registro/RegistrarPilotoMatricula/RegistrarMatricula';
import { ConsultaMatriculas } from './components/Consulta/ListaPilotosMatriculas/ConsultaMatriculas';
import { ModificarMatriculas } from './components/Modificar/ModificarPilotoMatricula/ModificarMatricula';
import { RegistrarPilotos } from './components/Registro/RegistrarPilotoMatricula/RegistrarPiloto';
import { ConsultarPilotos } from './components/Consulta/ListaPilotosMatriculas/ConsultaPilotos';
import { ModificarPilotos } from './components/Modificar/ModificarPilotoMatricula/ModificarPilotos';

function App() {

  return (
    <>
      <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path='/' element={<Menu/>}/>
          <Route path='/tarifas/consultar' element={<ConsultaTarifas/>}/>
          <Route path='/tarifas/registrar' element={<RegistrarTarifa/>}/>
          <Route path='/tarifas/modificar' element={<ModificarTarifas/>}/>
          <Route path='/destinos/consultar' element={<ConsultaDestinos/>}/>
          <Route path='/destinos/registrar' element={<RegistrarDestinos/>}/>
          <Route path='/destinos/modificar' element={<ModificarDestinos/>}/>
          <Route path='/aviones' element={<ListaAviones />} />
          <Route path='/aviones/nuevoAvion' element={<RegistrarAvion />}/>
          <Route path='/aviones/modificarAvion' element={<ModificarAvion />}/>
          <Route path='/modelos' element={<ListaModelos />} />
          <Route path='/modelos/nuevoModelo' element={<RegistrarModelo />}/>
          <Route path='/modelos/modificarModelo' element={<ModificarModelo />}/>
          <Route path='/aeropuertos' element={<ConsultaAeropuertos/>}/>
          <Route path='/aeropuertos/nuevoAeropuerto' element={<RegistroAeropuerto />}/>
          <Route path='/aeropuertos/modificarAeropuerto' element={<ModificaAeropuerto />}/>
          <Route path='/empleados' element={<ConsultaEmpleado/>}/>
          <Route path='/empleados/nuevoEmpleado' element={<RegistroEmpleado />}/>
          <Route path='/empleados/modificarEmpleado' element={<ModificaEmpleado />}/>
          <Route path='/matriculas/consultar' element={<ConsultaMatriculas/>}/>
          <Route path='/matriculas/registrar' element={<RegistrarMatriculas/>}/>
          <Route path='/matriculas/modificar' element={<ModificarMatriculas/>}/>
          <Route path='/pilotos/registrar' element={<RegistrarPilotos/>}/>
          <Route path='/pilotos/consultar' element={<ConsultarPilotos/>}/>
          <Route path='/pilotos/modificar' element={<ModificarPilotos/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
