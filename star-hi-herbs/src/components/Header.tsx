import React from 'react'
import Link from 'next/link'

export const Header = () => {
    return (
        <header style={{
            position: 'sticky',
            top: 0,
            zIndex: 100,
            backgroundColor: 'var(--warm-white)',
            borderBottom: '1px solid var(--border-color)',
            padding: '1.5rem 0'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                {/* Logo Area */}
                <div style={{ display: 'flex', gap: '3rem', alignItems: 'center' }}>
                    <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--botanical)' }}>
                        <svg width="24" height="24" viewBox="0 0 48 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path clipRule="evenodd" d="M24 4H6V17.3333V30.6667H24V44H42V30.6667V17.3333H24V4Z" fillRule="evenodd" />
                        </svg>
                        <h2 className="font-serif" style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em' }}>Star Hi Herbs</h2>
                    </Link>

                    <nav className="desktop-only" style={{ display: 'flex', gap: '2rem' }}>
                        {['Products', 'Research', 'Sustainability', 'Archive'].map(item => (
                            <Link key={item} href={`/${item.toLowerCase()}`} className="nav-link hover-accent">
                                {item}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Right Actions */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <button className="nav-link desktop-only">Search</button>
                    <Link href="/contact" className="btn-primary" style={{ padding: '0.75rem 2rem' }}>
                        Inquire
                    </Link>
                </div>
            </div>
        </header>
    )
}
