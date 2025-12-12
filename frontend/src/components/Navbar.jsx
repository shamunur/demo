import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="p-4 text-white bg-blue-600 shadow-md">
      <div className="container flex items-center justify-between mx-auto">
        <Link to="/" className="text-xl font-bold">Demo</Link>
        <div className="space-x-4">
          {user ? (
            <>
              <span className="font-semibold">Hello, {user.name}</span>
              <button 
                onClick={logout} 
                className="px-3 py-1 transition bg-red-500 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:underline">Login</Link>
              <Link to="/register" className="hover:underline">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
