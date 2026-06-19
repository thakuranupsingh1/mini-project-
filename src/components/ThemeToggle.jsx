import { FaMoon, FaSun } from "react-icons/fa";

export default function ThemeToggle({ dark, setDark }) {
  return (
    <button
      onClick={() => setDark(!dark)}
      className="bg-slate-800 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-all"
    >
      {dark ? <FaSun /> : <FaMoon />}
    </button>
  );
}