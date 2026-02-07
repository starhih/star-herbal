import { getPayload } from 'payload'
import React from 'react'
import config from '@/payload.config'
import Image from 'next/image'

export default async function CertificationsPage() {
    const payload = await getPayload({ config })

    const { docs: certifications } = await payload.find({
        collection: 'certifications',
        limit: 100,
    })

    return (
        <div className="certifications-page">
            <section className="section bg-light" style={{ padding: '8rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>Global Quality Standard</h1>
                    <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--color-text-muted)' }}>
                        Our facilities and processes adhere to the most stringent international audits, ensuring compliance and safety for every region we serve.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '3rem' }}>
                        {certifications.map((cert: any) => (
                            <div key={cert.id} className="card" style={{ padding: '3rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <div style={{ position: 'relative', width: '120px', height: '120px', marginBottom: '2rem' }}>
                                    <Image
                                        src={cert.imageUrl || '/placeholder-cert.jpg'}
                                        alt={cert.name}
                                        fill
                                        style={{ objectFit: 'contain' }}
                                    />
                                </div>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{cert.name}</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>{cert.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Quote */}
            <section className="section" style={{ backgroundColor: 'var(--color-primary)', color: 'white', textAlign: 'center' }}>
                <div className="container">
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <p style={{ fontSize: '2rem', fontStyle: 'italic', marginBottom: '2rem' }}>"Quality is not just a certification; it is the cornerstone of our manufacturing philosophy."</p>
                        <p style={{ textTransform: 'uppercase', letterSpacing: '2px', fontWeight: '700', color: 'var(--color-accent)' }}>Technical Quality Assurance Team</p>
                    </div>
                </div>
            </section>
        </div>
    )
}
