import { getPayload } from 'payload'
import React from 'react'
import config from '@/payload.config'
import Image from 'next/image'
import Link from 'next/link'

export default async function EventsPage() {
    const payload = await getPayload({ config })

    const { docs: events } = await payload.find({
        collection: 'events',
        sort: 'startDate',
        limit: 50,
    })

    return (
        <div className="events-page">
            <section className="section bg-primary" style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '8rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ color: 'white', fontSize: '3.5rem', marginBottom: '1.5rem' }}>Global Presence</h1>
                    <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem', opacity: 0.9 }}>
                        Join us at leading industry exhibitions and technical conferences across the globe.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container" style={{ maxWidth: '1000px' }}>
                    <div style={{ display: 'grid', gap: '4rem' }}>
                        {events.map((event: any, idx: number) => (
                            <div key={event.id} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem', alignItems: 'center', backgroundColor: 'white', padding: '3rem', borderRadius: '12px', border: '1px solid var(--color-border)' }}>
                                <div style={{ position: 'relative', height: '240px', borderRadius: '8px', overflow: 'hidden' }}>
                                    <Image src={event.imageUrl || 'https://images.unsplash.com/photo-1540575861501-7ad058c78a33?auto=format&fit=crop&q=80&w=800'} alt={event.name} fill style={{ objectFit: 'cover' }} />
                                </div>
                                <div>
                                    <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1rem', color: 'var(--color-secondary)', fontWeight: '700', fontSize: '0.9rem' }}>
                                        <span>{new Date(event.startDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} - {new Date(event.endDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                        <span>|</span>
                                        <span>{event.location}</span>
                                    </div>
                                    <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>{event.name}</h2>
                                    <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', lineHeight: '1.8' }}>{event.description}</p>
                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                        {event.website && <a href={event.website} target="_blank" className="btn btn-outline" style={{ fontSize: '0.8rem' }}>Event Website</a>}
                                        <Link href="/request-meeting" className="btn btn-primary" style={{ fontSize: '0.8rem' }}>Book a Meeting</Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {events.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '5rem 0' }}>
                            <p style={{ color: 'var(--color-text-muted)' }}>No upcoming events scheduled at this time.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    )
}
