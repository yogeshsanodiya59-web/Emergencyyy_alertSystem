import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <ShieldAlert className="h-12 w-12 text-primary" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-display text-on_surface">Create Account</h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-surface_container_low py-8 px-6 shadow rounded-[24px] border border-outline_variant/10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && <div className="p-3 bg-error_container text-on_error_container rounded-xl text-sm">{error}</div>}
            
            <div>
              <label className="block text-sm font-medium text-on_surface_variant mb-2">Full Name</label>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="appearance-none block w-full px-4 py-3 bg-surface_container_highest border-0 rounded-xl text-on_surface focus:ring-2 focus:ring-primary" />
            </div>

            <div>
              <label className="block text-sm font-medium text-on_surface_variant mb-2">Email address</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="appearance-none block w-full px-4 py-3 bg-surface_container_highest border-0 rounded-xl text-on_surface focus:ring-2 focus:ring-primary" />
            </div>

            <div>
              <label className="block text-sm font-medium text-on_surface_variant mb-2">Password</label>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="appearance-none block w-full px-4 py-3 bg-surface_container_highest border-0 rounded-xl text-on_surface focus:ring-2 focus:ring-primary" />
            </div>

            <div className="pt-2">
              <button type="submit" className="w-full flex justify-center py-4 px-4 rounded-full text-base font-semibold text-on_primary_container bg-primary hover:bg-primary_container transition-colors shadow-[0_4px_14px_0_rgba(255,84,78,0.2)]">
                Sign up
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-on_surface_variant">
              Already have an account? <Link to="/login" className="text-primary hover:text-primary_container font-medium ml-1">Log in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
