'use client';

import { PropsWithChildren } from 'react';
import Navbar from '@/components/Navbar/Navbar';
import AuthProvider from '@/hooks/useAuth';
import { MasterLayoutContainer, MasterLayoutContent } from './styles';

const MasterLayout = ({ children }: PropsWithChildren) => {
  return (
    <AuthProvider>
      <MasterLayoutContainer>
        <Navbar />
        <MasterLayoutContent>{children}</MasterLayoutContent>
      </MasterLayoutContainer>
    </AuthProvider>
  );
};

export default MasterLayout;
