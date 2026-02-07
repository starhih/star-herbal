import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function SustainabilityPage() {
    return (
        <div className="sustainability-page">
            <section className="section" style={{ padding: '8rem 0', textAlign: 'center', backgroundColor: '#eef2ee' }}>
                <div className="container">
                    <span style={{ color: 'var(--color-secondary)', fontWeight: '700', letterSpacing: '2px' }}>OUR COMMITMENT</span>
                    <h1 style={{ fontSize: '3.5rem', marginTop: '1rem', marginBottom: '1.5rem' }}>Sustaining Life, Protecting Nature</h1>
                    <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem', color: 'var(--color-text-muted)' }}>
                        We believe that the health of our planet is inextricably linked to the health of the people we serve.
                    </p>
                </div>
            </section>

            {/* Sourcing Section */}
            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '6rem', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Ethical Wildcrafting & Farming</h2>
                            <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                                Our sourcing network spans hundreds of small-holder farmers and wild-crafters. We ensure fair wages, safe working conditions, and regenerative harvesting techniques that protect biodiversity.
                            </p>
                            <div style={{ margin: '2.5rem 0' }}>
                                <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                    <div style={{ fontSize: '2rem' }}>♻️</div>
                                    <div>
                                        <h4 style={{ marginBottom: '0.3rem' }}>Zero Waste Initiatives</h4>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Upcycling plant biomass into fertilizer and feed.</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                    <div style={{ fontSize: '2rem' }}>💧</div>
                                    <div>
                                        <h4 style={{ marginBottom: '0.3rem' }}>Water Conservation</h4>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Closed-loop water treatment in our extraction facility.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div style={{ position: 'relative', height: '600px', borderRadius: '80px 0 80px 0', overflow: 'hidden' }}>
                            <Image
                                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800"
                                alt="Sustainable Field"
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Certifications Grid */}
            <section className="section" style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ color: 'white' }}>Transparency Matters</h2>
                        <p style={{ opacity: 0.8 }}>Our sustainability claims are backed by global audits and certifications.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
                        {/* Simple list of certs for visual */}
                        {['Organic (USDA/NPOP)', 'Fairtrade Certified', 'Non-GMO Project', 'Rainforest Alliance'].map(c => (
                            <div key={c} style={{ padding: '2rem', border: '1px solid rgba(255,255,255,0.2)', textAlign: 'center', borderRadius: '8px' }}>
                                <h4 style={{ color: 'white' }}>{c}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
