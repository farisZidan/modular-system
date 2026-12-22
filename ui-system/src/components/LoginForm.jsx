import React, { useState } from 'react';
import { loginUser } from '../services/api';
const LoginForm = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await loginUser(username, password);
      onLoginSuccess();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Login gagal. Periksa username/password dan server NestJS.',
      );
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="min-h-screen bg-tech-bg flex items-center justify-center p-safe-area">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md border-t-8 border-tech-primary p-8">
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
          Autentikasi JWT • Modul 7
        </p>
        <h1 className="text-2xl font-black uppercase tracking-tight text-slate-900 mt-1">
          SensorNodes <span className="text-tech-primary">Login</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Masuk untuk mengakses dashboard sensor & kendali lampu terproteksi.
        </p>
        {error && (
          <div
            className="mt-4 p-3 rounded-lg bg-red-50 border border-tech-danger text-tech-danger text-xs
font-semibold"
          >
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none
focus:ring-2 focus:ring-tech-primary"
              placeholder="admin"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none
focus:ring-2 focus:ring-tech-primary"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-lg bg-tech-primary text-white text-xs font-bold uppercase
tracking-wider hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? 'Memverifikasi...' : 'Masuk ke Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};
export default LoginForm;
