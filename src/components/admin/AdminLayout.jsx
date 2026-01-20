import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, Folder, Grid, User, Mail, LogOut } from 'lucide-react';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const navItems = [
    { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
    { to: '/admin/projects', icon: Folder, label: 'Proyectos' },
    { to: '/admin/categories', icon: Grid, label: 'Categorias' },
    { to: '/admin/about', icon: User, label: 'Sobre mi' },
    { to: '/admin/messages', icon: Mail, label: 'Mensajes' },
  ];

  return (
    <div className="min-h-screen bg-neutral-100">
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-neutral-900 text-white">
        <div className="p-6">
          <h1 className="font-display text-xl font-medium">Portfolio Admin</h1>
          <p className="text-sm text-neutral-400 mt-1">{user?.name}</p>
        </div>

        <nav className="px-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                'flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ' +
                (isActive ? 'bg-white/10 text-white' : 'text-neutral-400 hover:text-white hover:bg-white/5')
              }
            >
              <item.icon size={20} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-neutral-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            Cerrar sesion
          </button>
        </div>
      </aside>

      <main className="ml-64">
        <Outlet />
      </main>
    </div>
  );
}