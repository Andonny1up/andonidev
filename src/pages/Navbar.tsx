import useTheme from "../hooks/useTheme"
import { IoSunny, IoMoonSharp } from "react-icons/io5";
import { useTranslation } from "react-i18next";

const Navbar = () => {
    const { isDarkMode, toggleTheme } = useTheme()
    const { i18n } = useTranslation()
    const currentLang = i18n.language.startsWith('es') ? 'es' : 'en';

    const toggleLanguage = () => {
        const nextLanguage = currentLang === 'es' ? 'en' : 'es';
        i18n.changeLanguage(nextLanguage);
        localStorage.setItem('lang', nextLanguage);
    }

    return (
        <div className="fixed z-50 transition-all duration-300 bottom-4 inset-x-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-lg rounded-2xl border border-gray-200 dark:border-slate-800 sm:bottom-auto sm:top-0 sm:inset-x-0 sm:bg-white sm:dark:bg-slate-900/95 sm:backdrop-blur-none sm:rounded-none sm:border-none sm:shadow-md sm:dark:shadow-sm sm:dark:shadow-yellow-100/50">
            <header className="px-5 py-3 sm:py-4 flex justify-between items-center max-w-5xl mx-auto">
                <a href="#" className="font-bold text-xl tracking-tight text-gray-800 dark:text-white">
                    ANDONIDEV
                </a>

                <div className="flex gap-3 justify-end items-center">
                    <button
                        onClick={toggleLanguage}
                        className="px-3 py-1.5 text-xs font-bold rounded-full bg-slate-100 dark:bg-slate-800 flex items-center gap-1.5 transition-colors hover:bg-slate-200 dark:hover:bg-slate-700"
                        title={currentLang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
                        aria-label={currentLang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
                    >
                        <span className={currentLang === 'es' ? 'text-blue-600 dark:text-yellow-400' : 'text-gray-400 dark:text-slate-500'}>ES</span>
                        <span className="text-gray-300 dark:text-slate-600">/</span>
                        <span className={currentLang === 'en' ? 'text-blue-600 dark:text-yellow-400' : 'text-gray-400 dark:text-slate-500'}>EN</span>
                    </button>
                    <button
                        onClick={toggleTheme}
                        className="p-2 text-gray-800 dark:text-white rounded-full bg-slate-100 dark:bg-slate-800 transition-colors hover:bg-slate-200 dark:hover:bg-slate-700"
                        aria-label="Toggle Theme"
                    >
                        {isDarkMode ? <IoSunny size={20} /> : <IoMoonSharp size={20} />}
                    </button>
                </div>
            </header>
        </div>
    )
}

export default Navbar
