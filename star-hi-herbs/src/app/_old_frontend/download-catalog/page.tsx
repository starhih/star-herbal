import React from 'react'
import Link from 'next/link'

export default function DownloadCatalogPage() {
    return (
        <div className="download-page">
            <section className="section bg-primary" style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '10rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ color: 'white', fontSize: '3.5rem', marginBottom: '1.5rem' }}>Product Portfolio 2026</h1>
                    <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem', opacity: 0.9 }}>
                        Access our complete technical catalog, including botanical profiles and standardization benchmarks.
                    </p>

                    <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                        <button className="btn btn-primary" style={{ backgroundColor: 'var(--color-accent)', borderColor: 'var(--color-accent)', padding: '1.5rem 3rem' }}>Download Global Catalog (PDF)</button>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
                    <h2 style={{ marginBottom: '2rem' }}>Need Category Specific Lists?</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <a href="#" className="card" style={{ padding: '2rem' }}>Herbal Extracts List</a>
                        <a href="#" className="card" style={{ padding: '2rem' }}>Organic Certified List</a>
                        <a href="#" className="card" style={{ padding: '2rem' }}>Vitamins & Amino Acids</a>
                        <a href="#" className="card" style={{ padding: '2rem' }}>Customer Formulations Guide</a>
                    </div>

                    <div style={{ marginTop: '5rem' }}>
                        <p style={{ color: 'var(--color-text-muted)' }}>Are you a distributor? <Link href="/contact" style={{ color: 'var(--color-primary)', fontWeight: '700' }}>Request our Distribution Partner Kit →</Link></p>
                    </div>
                </div>
            </section>
        </div>
    )
}
