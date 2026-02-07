import React from 'react'

export default function PatentsPage() {
    return (
        <div className="patents-page">
            <section className="section bg-primary" style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '6rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ color: 'white', fontSize: '3rem' }}>Intellectual Property</h1>
                    <p style={{ opacity: 0.9, marginTop: '1rem' }}>Our commitment to innovation is protected by extensive global patents and proprietary processes.</p>
                </div>
            </section>

            <section className="section">
                <div className="container" style={{ maxWidth: '900px' }}>
                    <div style={{ display: 'grid', gap: '2rem' }}>
                        {[
                            { title: 'Novel Extraction of Curcuminoids', id: 'US Patent 1234567', country: 'United States' },
                            { title: 'Modified Ashwagandha Recovery Process', id: 'EP Patent 9876543', country: 'European Union' },
                            { title: 'High Potency Boswellic Acid Concentration', id: 'IN Patent 543210', country: 'India' },
                            { title: 'Solvent Neutralization Technique for Phyto-extracts', id: 'PCT/IN2023/123456', country: 'International' }
                        ].map((patent, idx) => (
                            <div key={idx} style={{ padding: '2.5rem', backgroundColor: 'white', border: '1px solid var(--color-border)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>{patent.title}</h3>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>{patent.country}</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--color-secondary)', display: 'block' }}>PATENT ID</span>
                                    <span style={{ fontSize: '1.1rem', fontWeight: '600' }}>{patent.id}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: '5rem', padding: '4rem', backgroundColor: '#f9f7f2', borderRadius: '12px', textAlign: 'center' }}>
                        <h3>Collaborative R&D</h3>
                        <p style={{ margin: '1.5rem 0 2.5rem', color: 'var(--color-text-muted)' }}>
                            We partner with global pharmaceutical and nutraceutical leaders to develop patentable ingredient profiles.
                        </p>
                        <a href="/contact" className="btn btn-primary">Strategic Partnership Inquiry</a>
                    </div>
                </div>
            </section>
        </div>
    )
}
