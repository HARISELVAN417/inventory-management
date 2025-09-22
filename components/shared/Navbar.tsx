import React, { useContext, useState, useRef, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ThemeContext } from '../../context/ThemeContext';
import { AuthContext } from '../../context/AuthContext';
import { CartContext } from '../../context/CartContext';
import { SunIcon, MoonIcon, CartIcon, UserIcon, LogoutIcon, MenuIcon, CloseIcon, DashboardIcon, ProductsIcon, SalesIcon } from './Icons';

const Navbar: React.FC = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const { user, logout } = useContext(AuthContext);
    const { itemCount } = useContext(CartContext);
    const [profileOpen, setProfileOpen] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const profileRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
                setProfileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const navItems = [
        { path: '/', name: 'Dashboard', icon: <DashboardIcon className="h-5 w-5" /> },
        { path: '/products', name: 'Products', icon: <ProductsIcon className="h-5 w-5" /> },
        { path: '/sales', name: 'Sales', icon: <SalesIcon className="h-5 w-5" /> },
    ];
    
    const NavLinks = ({isMobile = false}: {isMobile?: boolean}) => (
        <>
            {navItems.map(item => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => isMobile && setSidebarOpen(false)}
                    className={({ isActive }) => 
                        `flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                            isActive 
                                ? 'bg-sky-600 text-white shadow-sm' 
                                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700'
                        }`
                    }
                >
                    {item.icon}
                    <span>{item.name}</span>
                </NavLink>
            ))}
        </>
    );

    return (
        <>
            {/* Top Bar */}
            <header className="fixed top-0 left-0 md:left-64 right-0 z-30 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 h-16 flex items-center justify-between px-6">
                <div className="flex items-center">
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden mr-4 text-gray-500 dark:text-gray-400">
                        {sidebarOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                    </button>
                    <h1 className="text-xl font-bold text-gray-800 dark:text-white hidden sm:block">Dashboard</h1>
                </div>

                <div className="flex items-center space-x-4">
                    <button onClick={toggleTheme} className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700">
                        {theme === 'light' ? <MoonIcon className="h-6 w-6" /> : <SunIcon className="h-6 w-6" />}
                    </button>

                    <Link to="/sales" className="relative p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700">
                        <CartIcon className="h-6 w-6" />
                        {itemCount > 0 && (
                            <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                                {itemCount}
                            </span>
                        )}
                    </Link>

                    <div className="relative" ref={profileRef}>
                        <button onClick={() => setProfileOpen(!profileOpen)} className="p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 focus:ring-offset-gray-100 dark:focus:ring-offset-slate-800">
                             <UserIcon className="h-8 w-8 text-gray-500 dark:text-gray-400" />
                        </button>
                        {profileOpen && (
                            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-700 rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5">
                                <div className="px-4 py-3 text-sm text-gray-700 dark:text-gray-200 border-b dark:border-slate-600">
                                    <p className="font-semibold truncate">Signed in as</p>
                                    <p className="font-medium truncate">{user?.email}</p>
                                </div>
                                <button onClick={logout} className="w-full text-left flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-600">
                                    <LogoutIcon className="h-5 w-5"/>
                                    <span>Logout</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Sidebar */}
             <aside className={`fixed top-0 left-0 z-40 w-64 h-screen bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 transition-transform md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                 <div className="h-16 flex items-center justify-center border-b border-gray-200 dark:border-slate-700">
                     <Link to="/" className="text-2xl font-bold text-sky-600 dark:text-sky-400">Inventify</Link>
                 </div>
                 <nav className="p-4 space-y-2">
                     <NavLinks isMobile={true}/>
                 </nav>
             </aside>

             {sidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden" onClick={() => setSidebarOpen(false)}></div>}
        </>
    );
};

export default Navbar;