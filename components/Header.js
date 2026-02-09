'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';

export default function Header(){

    const pathname = usePathname();

    //array con las rutas de navegacion
    const routes = [
        { href: '/', label: 'Inicio' },
        { href: '/blog', label: 'Blog' },
        { href: '/about', label: 'Acerca de' },
        { href: '/contact', label: 'Contacto' },
    ];

    return (
        <header className='sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700'>
            <div className='container p-4 mx-auto'>
                <div className='flex items-center justify-between'>
                    {/* Logo */}
                    <div className='flex items-center space-x-2'>
                        <div className='w-8 h-8 bg-linear-to-r from-blue-500 to-purple-600 rounded-lg'></div>
                        <Link href="/" className='text-2xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
                            Mi Blog
                        </Link>
                    </div>

                    {/* Navegacion */}
                    <nav className='hidden md:flex items-center gap-6'>
                        {routes.map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                className={`text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors ${pathname === route.href ? 'font-semibold text-primary' : ''}`}
                            >
                                {route.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Boton de modo oscuro */}
                    <ThemeToggle />
                </div>
            </div>
        </header>
    )
}