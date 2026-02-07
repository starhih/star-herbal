import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function AboutPage() {
    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="page-hero" style={{
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                padding: 'var(--spacing-xl) 0',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h1 style={{ color: 'white', fontSize: '3.5rem', marginBottom: '1.5rem' }}>Our Heritage</h1>
                    <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', opacity: 0.9 }}>
                        A two-decade journey of bringing the purest gifts of nature to the world through sustainable science and technical excellence.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                        <div>
                            <span className="serif" style={{ color: 'var(--color-accent)', fontWeight: '600' }}>Rooted in Excellence</span>
                            <h2 style={{ fontSize: '2.5rem', margin: '1rem 0 2rem' }}>A Legacy of Purity</h2>
                            <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                                Since its inception in 2004, Star Hi Herbs has been at the forefront of the herbal extraction industry. Founded with a vision to bridge the gap between traditional herbal wisdom and modern scientific standards, we have grown into a global leader in phyto-chemistry.
                            </p>
                            <p style={{ marginBottom: '2rem' }}>
                                Our commitment goes beyond manufacturing. We are dedicated to sustainable sourcing, precision engineering, and rigorous quality control that exceeds international standards (WHO-GMP, ISO, HACCP).
                            </p>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                                <div>
                                    <h4 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>20+</h4>
                                    <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>Years of Experience</p>
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>40+</h4>
                                    <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>Countries Served</p>
                                </div>
                            </div>
                        </div>
                        <div style={{ position: 'relative', height: '600px', borderRadius: '12px', overflow: 'hidden' }}>
                            <Image
                                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800"
                                alt="Herbal Heritage"
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="section" style={{ backgroundColor: '#f9f7f2' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '2.5rem' }}>Our Core Pillars</h2>
                        <div style={{ width: '60px', height: '3px', backgroundColor: 'var(--color-accent)', margin: '1rem auto' }}></div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
                        <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>🌿</div>
                            <h3>Sustainable Sourcing</h3>
                            <p style={{ color: 'var(--color-text-muted)', marginTop: '1rem' }}>
                                Working directly with farming communities to ensure ethical practices and the highest grade raw materials.
                            </p>
                        </div>
                        <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>🔬</div>
                            <h3>Scientific Precision</h3>
                            <p style={{ color: 'var(--color-text-muted)', marginTop: '1rem' }}>
                                Utilizing advanced extraction technologies to maintain the full spectrum of bioactive compounds.
                            </p>
                        </div>
                        <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>🌍</div>
                            <h3>Global Quality</h3>
                            <p style={{ color: 'var(--color-text-muted)', marginTop: '1rem' }}>
                                Adhering to the most stringent international certifications to provide safe and effective ingredients.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section" style={{ textAlign: 'center' }}>
                <div className="container">
                    <div style={{ backgroundColor: 'var(--color-primary)', padding: '5rem', borderRadius: '12px', color: 'white' }}>
                        <h2 style={{ color: 'white', fontSize: '2.5rem', marginBottom: '1.5rem' }}>Interested in our Manufacturing?</h2>
                        <p style={{ fontSize: '1.2rem', marginBottom: '2.5rem', opacity: 0.9 }}>
                            Download our corporate profile to learn more about our facility and capabilities.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <Link href="/contact" className="btn btn-primary" style={{ backgroundColor: 'var(--color-accent)', borderColor: 'var(--color-accent)' }}>Get in Touch</Link>
                            <Link href="/innovation" className="btn btn-outline" style={{ borderColor: 'white', color: 'white' }}>Our Research</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
