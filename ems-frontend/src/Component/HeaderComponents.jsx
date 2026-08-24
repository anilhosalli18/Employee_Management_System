import React from 'react';
import { NavLink } from 'react-router-dom';
import { useToast } from './ToastContext';
import { LayoutDashboard, Users, Building2, Sun, Moon } from 'lucide-react';

const HeaderComponents = () => {
  const { theme, toggleTheme } = useToast() || { theme: 'light', toggleTheme: () => {} };

  return (
    <div>
      <header>
        <nav className='navbar navbar-expand-lg navbar-dark bg-dark px-4 shadow-sm'>
          <NavLink className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/dashboard">
            <span className='fs-4'>👥</span> EMS Pro
          </NavLink>
          
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link d-flex align-items-center gap-1" to="/dashboard">
                  <LayoutDashboard size={18} /> Dashboard
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link d-flex align-items-center gap-1" to="/employees">
                  <Users size={18} /> Employees
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link d-flex align-items-center gap-1" to="/departments">
                  <Building2 size={18} /> Departments
                </NavLink>
              </li>
            </ul>

            {/* Dark / Light Theme Toggle Button */}
            <button 
              className='btn btn-outline-light btn-sm d-flex align-items-center gap-2 px-3 py-1 rounded-pill'
              onClick={toggleTheme}
              title='Toggle Light/Dark Theme'
            >
              {theme === 'dark' ? (
                <>
                  <Sun size={16} className='text-warning' /> Light Mode
                </>
              ) : (
                <>
                  <Moon size={16} className='text-info' /> Dark Mode
                </>
              )}
            </button>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default HeaderComponents;
