import { getPayload } from 'payload'
import React from 'react'
import config from '@/payload.config'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const payload = await getPayload({ config })

    const { docs: jobs } = await payload.find({
        collection: 'jobs',
        where: {
            slug: { equals: slug },
        },
        limit: 1,
    })

    if (!jobs.length) return notFound()
    const job = jobs[0]

    return (
        <div className="job-page">
            <header className="section" style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '6rem 0' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <Link href="/careers" style={{ color: 'var(--color-accent)', fontWeight: '700', fontSize: '0.8rem', textTransform: 'uppercase' }}>← Back to Careers</Link>
                    <h1 style={{ color: 'white', fontSize: '3rem', margin: '1.5rem 0 1rem' }}>{job.title}</h1>
                    <div style={{ display: 'flex', gap: '2rem', fontSize: '1rem', opacity: 0.9 }}>
                        <span>📍 {job.location}</span>
                        <span>📁 {job.department || 'General'}</span>
                    </div>
                </div>
            </header>

            <section className="section">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div style={{ marginBottom: '3rem' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>Job Description</h3>
                        <p style={{ lineHeight: '1.8', color: 'var(--color-text-muted)' }}>{job.description}</p>
                    </div>

                    <div style={{ marginBottom: '3rem' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>Responsibilities</h3>
                        <ul style={{ paddingLeft: '1.5rem', color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                            {job.responsibilities?.map((item: any, i: number) => (
                                <li key={i} style={{ marginBottom: '0.8rem' }}>{item.responsibility}</li>
                            ))}
                        </ul>
                    </div>

                    <div style={{ padding: '4rem', backgroundColor: '#f9f7f2', borderRadius: '12px', textAlign: 'center' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>Interested in this position?</h3>
                        <p style={{ marginBottom: '2.5rem', color: 'var(--color-text-muted)' }}>
                            Please send your updated CV and cover letter to our recruitment team.
                        </p>
                        <a href="mailto:careers@starhiherbs.com" className="btn btn-primary">Apply for this Position</a>
                    </div>
                </div>
            </section>
        </div>
    )
}
