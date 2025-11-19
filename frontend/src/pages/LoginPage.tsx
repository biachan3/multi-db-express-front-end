import { useState, useEffect } from "react";
import { loginUser, getClinics } from "../services/api";
import type { Clinic } from "../types/clinic";
import { AxiosError } from "axios";
import { FiLogIn } from "react-icons/fi";

export default function LoginPage() {
  const [tenant, setTenant] = useState<string>("");
  const [username, setUsername] = useState<string>(""); // <-- ganti email jadi username
  const [password, setPassword] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [clinicLoading, setClinicLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadClinics() {
      try {
        const res = await getClinics();
        setClinics(res.data);
      } catch (error) {
        console.error("Clinic fetch error:", error);
      } finally {
        setClinicLoading(false);
      }
    }
    loadClinics();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!tenant) {
      setMessage("⚠ Silakan pilih klinik");
      return;
    }

    try {
      setLoading(true);
      await loginUser(tenant, username, password); // <-- username bukan email
      setMessage("Login berhasil!");
    } catch (err: unknown) {
      const axiosErr = err as AxiosError<{ error: string }>;
      const msg = axiosErr.response?.data?.error ?? "Terjadi kesalahan";
      setMessage("❌ Login gagal: " + msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
        <div className="text-center mb-6">
          <FiLogIn size={44} className="mx-auto text-blue-600 mb-2" />
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
          <p className="text-gray-500 text-sm">
            Login ke sistem multi-klinik Anda
          </p>
        </div>

        {message && (
          <p className="mb-4 text-center text-sm text-red-600">{message}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Pilih Klinik */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Klinik
            </label>
            {clinicLoading ? (
              <div className="text-gray-500 text-sm">
                Memuat daftar klinik...
              </div>
            ) : (
              <select
                value={tenant}
                onChange={(e) => setTenant(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="">-- pilih klinik --</option>
                {clinics.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Username */}
          <div className="relative">
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="peer w-full border border-gray-300 rounded-lg px-3 py-3 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <label className="absolute left-3 top-3 text-gray-500 text-sm transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-blue-500 peer-valid:-top-2 peer-valid:text-xs">
              Username
            </label>
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="peer w-full border border-gray-300 rounded-lg px-3 py-3 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <label className="absolute left-3 top-3 text-gray-500 text-sm transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-blue-500 peer-valid:-top-2 peer-valid:text-xs">
              Password
            </label>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-lg font-semibold text-lg transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <FiLogIn />
                Login
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
