import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import { CartToast } from '../components/common/CartToast';

export const StoreLayout = ({ children }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <main style={{ flex: '1 0 auto' }}>
        {children || <Outlet />}
      </main>
      <Footer />
      <CartToast />
    </div>
  );
};

export default StoreLayout;
