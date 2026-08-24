import './App.css';
import EmployeeComponent from './Component/EmployeeComponent';
import FooterComponent from './Component/FooterComponent';
import HeaderComponents from './Component/HeaderComponents';
import ListEmployeeComponent from './Component/ListEmployeeComponent';
import ListDepartmentComponent from './Component/ListDepartmentComponent';
import DepartmentComponent from './Component/DepartmentComponent';
import DashboardComponent from './Component/DashboardComponent';
import { ToastProvider } from './Component/ToastContext';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <HeaderComponents />
        <main className="main-content">
          <Routes>
            {/* Main Dashboard */}
            <Route path='/' element={<DashboardComponent />}></Route>
            <Route path='/dashboard' element={<DashboardComponent />}></Route>

            {/* Employee Routes */}
            <Route path='/employees' element={<ListEmployeeComponent />}></Route>
            <Route path='/add-employee' element={<EmployeeComponent />}></Route>
            <Route path='/update-employee/:id' element={<EmployeeComponent />}></Route>
            <Route path='/edit-employee/:id' element={<EmployeeComponent />}></Route>

            {/* Department Routes */}
            <Route path='/departments' element={<ListDepartmentComponent />}></Route>
            <Route path='/add-department' element={<DepartmentComponent />}></Route>
            <Route path='/edit-department/:id' element={<DepartmentComponent />}></Route>
          </Routes>
        </main>
        <FooterComponent />
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
