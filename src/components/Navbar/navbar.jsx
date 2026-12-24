import {useEffect, useRef, useState} from 'react'

import './navbar.css'

const links = [
    {text: 'О компании', url: '#about'},
    {text: 'Лаборатория', url: '#laboratory'},
    {text: 'Услуги', url: '#services'},
    {text: 'Портфолио', url: '#portfolio'},
    {text: 'Партнеры', url: '#partners'},
    {text: 'Лицензии', url: '#licenses'},
    {text: 'Контакты', url: '#contacts'},
]

const NavigationLinks = ({onNavigate}) => (
    <nav className="navbar-links" aria-label="Разделы сайта">
        {links.map(link => (
            <a key={link.url} href={link.url} onClick={onNavigate}>
                {link.text}
            </a>
        ))}
    </nav>
)

const Navbar = () => {
    const menu = useRef(null)
    const [menuOpen, setMenuOpen] = useState(false)

    const openMenu = event => {
        event.currentTarget.focus({preventScroll: true})
        menu.current.showModal()
        setMenuOpen(true)
    }

    const closeMenu = () => menu.current.close()

    useEffect(() => {
        const desktop = window.matchMedia('(min-width: 768px)')
        const handleChange = () => {
            if (desktop.matches) closeMenu()
        }
        desktop.addEventListener('change', handleChange)
        return () => desktop.removeEventListener('change', handleChange)
    }, [])

    return (
        <header className="navbar">
            <div className="navbar-bar">
                <img alt="ЭЦ ПСП" src="/images/logo_no_text.png" className="navbar-logo"/>
                <NavigationLinks/>
                <button
                    type="button"
                    className="navbar-button navbar-open"
                    aria-label="Открыть меню"
                    aria-haspopup="dialog"
                    aria-controls="mobile-menu"
                    aria-expanded={menuOpen}
                    onClick={openMenu}
                >
                    <svg viewBox="0 0 1024 1024" aria-hidden="true">
                        <path d="M128 554.67h768v-85.34H128v85.34zM128 768h768v-85.34H128V768zM128 341.33h768V256H128v85.33z"/>
                    </svg>
                </button>
            </div>
            <dialog
                ref={menu}
                id="mobile-menu"
                className="navbar-menu"
                aria-label="Меню"
                onClose={() => setMenuOpen(false)}
            >
                <div className="navbar-menu-header">
                    <img alt="ЭЦ ПСП" src="/images/logo_no_text.png" className="navbar-logo"/>
                    <button type="button" className="navbar-button" aria-label="Закрыть меню" onClick={closeMenu}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M5 5L19 19M19 5L5 19" stroke="currentColor" strokeWidth="2"/>
                        </svg>
                    </button>
                </div>
                <NavigationLinks onNavigate={closeMenu}/>
            </dialog>
        </header>
    )
}

export default Navbar
