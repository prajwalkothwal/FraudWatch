import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export function DashboardLayout() {
  return (
    <div className="flex h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#0d1633] via-[#040914] to-[#010308] text-foreground overflow-hidden selection:bg-primary/30">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden relative z-10 w-full">
        <Navbar />
        <main className="flex-1 overflow-y-auto bg-transparent p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
