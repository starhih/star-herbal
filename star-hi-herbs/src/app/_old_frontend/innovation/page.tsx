import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function InnovationPage() {
    return (
        <div className="innovation-page">
            {/* Hero */}
            <section className="section bg-primary" style={{ backgroundColor: '#0a3a2a', color: 'white', padding: '8rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ color: 'white', fontSize: '3.5rem', marginBottom: '1.5rem' }}>Pioneering Phyto-Chemistry</h1>
                    <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem', opacity: 0.9 }}>
                        Our R&D facility is a crucible of innovation, where traditional herbal knowledge meets cutting-edge molecular science.
                    </p>
                </div>
            </section>

            {/* Lab Section */}
            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '5rem', alignItems: 'center' }}>
                        <div style={{ position: 'relative', height: '600px', borderRadius: '8px', overflow: 'hidden' }}>
                            <Image
                                src="https://images.unsplash.com/photo-1579152276503-34e85741f0b0?auto=format&fit=crop&q=80&w=800"
                                alt="Research Lab"
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>State-of-the-Art Research</h2>
                            <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
                                We don't just extract; we refine. Our research team focuses on identifying specific bioactive markers that deliver the most potent therapeutic outcomes.
                            </p>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                                <div style={{ padding: '2rem', border: '1px solid var(--color-border)', borderRadius: '4px' }}>
                                    <h4 style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>Marker Identification</h4>
                                    <p style={{ fontSize: '0.85rem' }}>Precision isolation of primary and secondary metabolites.</p>
                                </div>
                                <div style={{ padding: '2rem', border: '1px solid var(--color-border)', borderRadius: '4px' }}>
                                    <h4 style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>Bioavailability</h4>
                                    <p style={{ fontSize: '0.85rem' }}>Enhancing nutrient absorption through novel delivery systems.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Section */}
            <section className="section" style={{ backgroundColor: 'var(--color-surface)' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ marginBottom: '4rem' }}>Technical Capabilities</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                        {['Supercritical CO2 Extraction', 'Flash Chromatography', 'Industrial Freeze Drying', 'HPTLC Fingerprinting', 'Micro-Encapsulation'].map((tech) => (
                            <div key={tech} style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                                <h4 style={{ color: 'var(--color-primary)' }}>{tech}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Branded Section */}
            <section className="section">
                <div className="container" style={{ backgroundColor: 'var(--color-primary)', borderRadius: '12px', padding: '6rem', color: 'white', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px' }}>
                        <h2 style={{ color: 'white', fontSize: '2.5rem', marginBottom: '1.5rem' }}>Proprietary Branded Ingredients</h2>
                        <p style={{ fontSize: '1.1rem', marginBottom: '2.5rem' }}>
                            Our clinically-validated branded ingredients offer unique market advantages with proven efficacy data and IP protection.
                        </p>
                        <Link href="/collections/branded-ingredients" className="btn btn-primary" style={{ backgroundColor: 'var(--color-accent)', borderColor: 'var(--color-accent)' }}>Explore Branded</Link>
                    </div>
                    <div style={{ position: 'absolute', right: '-10%', top: '50%', transform: 'translateY(-50%)', opacity: 0.1, fontSize: '20rem' }}>🧬</div>
                </div>
            </section>
        </div>
    )
}
