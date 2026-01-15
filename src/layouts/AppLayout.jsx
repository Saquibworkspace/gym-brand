import { Outlet } from 'react-router-dom';
import '../styles/appLayout.css';

function AppLayout() {
  return (
    <div className="app-layout">
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
