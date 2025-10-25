import {ReactNode} from 'react';
import { HeaderDashboard } from './components/headerDashboard';

export default function DashboardLayout({children}: {children: ReactNode}) {
  return (
   <>
     <HeaderDashboard />
    {children}
   </>
  );
}