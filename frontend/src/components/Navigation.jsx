import { Link, useLocation } from 'react-router-dom';
import { Home, Users, Clock, LogOut, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Navigation() {
  const { logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Contacts', path: '/contacts', icon: Users },
    { name: 'History', path: '/history', icon: Clock },
  ];

  return (
    <nav className="fixed bottom-0 w-full bg-surface_container/90 backdrop-blur-lg border-t border-outline_variant/10 pb-safe pt-2 px-6 z-50 rounded-t-[24px]">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex flex-col items-center p-2 transition-colors ${
                isActive ? 'text-primary' : 'text-on_surface_variant hover:text-on_surface'
              }`}
            >
              <item.icon className={`h-6 w-6 ${isActive ? 'fill-primary/20' : ''}`} />
              <span className="text-[10px] mt-1 font-medium">{item.name}</span>
            </Link>
          );
        })}
        <button onClick={toggleTheme} className="flex flex-col items-center p-2 text-on_surface_variant hover:text-on_surface">
          {isDark ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />}
          <span className="text-[10px] mt-1 font-medium">Theme</span>
        </button>
        <button onClick={logout} className="flex flex-col items-center p-2 text-on_surface_variant hover:text-on_surface">
          <LogOut className="h-6 w-6" />
          <span className="text-[10px] mt-1 font-medium">Logout</span>
        </button>
      </div>
    </nav>
  );
}
