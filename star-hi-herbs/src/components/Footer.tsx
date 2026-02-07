import React from 'react'
import Link from 'next/link'

export const Footer = () => {
    return (
        <footer className="bg-botanical" style={{ padding: '6rem 0 3rem' }}>
            <div className="container">
                <div className="grid-cols-4" style={{ backgroundColor: 'transparent', gap: '4rem', marginBottom: '6rem' }}>

                    {/* Brand Col */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--warm-white)' }}>
                            <svg width="24" height="24" viewBox="0 0 48 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path clipRule="evenodd" d="M24 4H6V17.3333V30.6667H24V44H42V30.6667V17.3333H24V4Z" fillRule="evenodd" />
                            </svg>
                            <h2 className="font-serif" style={{ fontSize: '1.25rem', fontWeight: 700 }}>Star Hi Herbs</h2>
                        </div>
                        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: 'rgba(246, 243, 238, 0.6)', lineHeight: '1.6' }}>
                            Corporate headquarters specializing in high-contrast botanical science and ethical extraction.
                        </p>
                    </div>

                    {/* Capabilities */}
                    <div>
                        <h4 className="nav-link" style={{ marginBottom: '2rem', color: 'var(--warm-white)' }}>Capabilities</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', listStyle: 'none' }}>
                            {['R&D Laboratory', 'Custom Formulation', 'Quality Assurance'].map(item => (
                                <li key={item}><Link href="#" style={{ fontSize: '0.875rem', color: 'rgba(246, 243, 238, 0.6)' }} className="hover-accent">{item}</Link></li>
                            ))}
                        </ul>
                    </div>

                    {/* Archive */}
                    <div>
                        <h4 className="nav-link" style={{ marginBottom: '2rem', color: 'var(--warm-white)' }}>Archive</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', listStyle: 'none' }}>
                            {['Product Catalogue', 'Scientific Whitepapers', 'Sustainability Reports'].map(item => (
                                <li key={item}><Link href="#" style={{ fontSize: '0.875rem', color: 'rgba(246, 243, 238, 0.6)' }} className="hover-accent">{item}</Link></li>
                            ))}
                        </ul>
                    </div>

                    {/* Connection */}
                    <div>
                        <h4 className="nav-link" style={{ marginBottom: '2rem', color: 'var(--warm-white)' }}>Connection</h4>
                        <p style={{ fontSize: '0.875rem', color: 'rgba(246, 243, 238, 0.6)', fontStyle: 'italic', marginBottom: '1.5rem' }}>info@starhiherbs.com</p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Link href="#" className="nav-link" style={{ fontSize: '10px', opacity: 0.6 }}>LinkedIn</Link>
                            <Link href="#" className="nav-link" style={{ fontSize: '10px', opacity: 0.6 }}>Instagram</Link>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={{ borderTop: '1px solid rgba(246, 243, 238, 0.1)', paddingTop: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p className="nav-link" style={{ fontSize: '9px', opacity: 0.4 }}>© {new Date().getFullYear()} Star Hi Herbs. Nature's Precision.</p>
                    <div style={{ display: 'flex', gap: '2rem' }}>
                        <Link href="#" className="nav-link" style={{ fontSize: '9px', opacity: 0.4 }}>Privacy Architecture</Link>
                        <Link href="#" className="nav-link" style={{ fontSize: '9px', opacity: 0.4 }}>Terms of Engagement</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
