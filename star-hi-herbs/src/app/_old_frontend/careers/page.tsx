import { getPayload } from 'payload'
import React from 'react'
import config from '@/payload.config'
import Image from 'next/image'
import Link from 'next/link'

export default async function CareersPage() {
    const payload = await getPayload({ config })

    const { docs: jobs } = await payload.find({
        collection: 'jobs',
        limit: 20,
    })

    return (
        <div className="careers-page">
            <section className="section" style={{ padding: '8rem 0', backgroundColor: 'var(--color-surface)', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>Join Our Mission</h1>
                    <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.2rem', color: 'var(--color-text-muted)' }}>
                        We are looking for passionate individuals to help us redefine the future of natural health solutions through science and technical excellence.
                    </p>
                </div>
            </section>

            {/* Culture Section */}
            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', textAlign: 'center' }}>
                        <div style={{ padding: '3rem', backgroundColor: '#f9f7f2', borderRadius: '12px' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>🚀</div>
                            <h3>Innovation First</h3>
                            <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Working at the cutting edge of phyto-chemistry and extraction technology.</p>
                        </div>
                        <div style={{ padding: '3rem', backgroundColor: '#f9f7f2', borderRadius: '12px' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>🌱</div>
                            <h3>Growth Oriented</h3>
                            <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Continuous learning and career development in a global manufacturing environment.</p>
                        </div>
                        <div style={{ padding: '3rem', backgroundColor: '#f9f7f2', borderRadius: '12px' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>🤝</div>
                            <h3>Inclusive Culture</h3>
                            <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>A diverse, collaborative team driven by shared values of purity and integrity.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Jobs List */}
            <section className="section">
                <div className="container" style={{ maxWidth: '900px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '4rem' }}>Current Openings</h2>
                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        {jobs.map((job: any) => (
                            <Link key={job.id} href={`/careers/${job.slug}`} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2rem 3rem', textDecoration: 'none' }}>
                                <div>
                                    <h4 style={{ fontSize: '1.2rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>{job.title}</h4>
                                    <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                                        <span>📍 {job.location}</span>
                                        <span>📁 {job.department || 'General'}</span>
                                    </div>
                                </div>
                                <span className="btn btn-outline" style={{ fontSize: '0.75rem', padding: '0.6rem 1.2rem' }}>Apply Now</span>
                            </Link>
                        ))}
                    </div>

                    {jobs.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '5rem 0' }}>
                            <p style={{ color: 'var(--color-text-muted)' }}>No positions currently open. Feel free to send your CV to careers@starhiherbs.com</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    )
}
