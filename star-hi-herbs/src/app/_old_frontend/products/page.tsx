import { getPayload } from 'payload'
import React from 'react'
import config from '@/payload.config'
import Image from 'next/image'
import Link from 'next/link'

export default async function ProductsCatalogPage() {
    const payload = await getPayload({ config })

    const { docs: categories } = await payload.find({
        collection: 'categories',
        sort: 'name',
        limit: 20,
    })

    return (
        <div className="catalog-page">
            <section className="page-hero bg-primary" style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '5rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ color: 'white', fontSize: '3rem', marginBottom: '1rem' }}>Product Portfolio</h1>
                    <p style={{ maxWidth: '700px', margin: '0 auto', opacity: 0.9 }}>
                        Explore our comprehensive range of standardized herbal extracts, organic ingredients, and research-backed branded solutions.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '2rem' }}>
                        {categories.map((cat: any) => (
                            <Link href={`/collections/${cat.slug}`} key={cat.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                                <div className="card-image" style={{ height: '240px' }}>
                                    <Image
                                        src={cat.imageUrl || '/placeholder-cat.jpg'}
                                        alt={cat.name}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                                <div className="card-content" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ marginBottom: '1rem' }}>{cat.name}</h3>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                                            {cat.description?.substring(0, 120)}...
                                        </p>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
                                        <span style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--color-primary)' }}>{cat.count || 0} Products</span>
                                        <span className="btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.75rem', borderRadius: '4px', border: '1px solid var(--color-primary)' }}>Explore →</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Section */}
            <section className="section" style={{ backgroundColor: 'var(--color-accent-light)', padding: '6rem 0' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Custom Formulations</h2>
                        <p style={{ fontSize: '1.1rem', marginBottom: '2.5rem' }}>
                            Don't see exactly what you're looking for? Our R&D team specializes in custom extraction profiles and unique ingredient blends tailored to your specific formulation needs.
                        </p>
                        <Link href="/contact" className="btn btn-primary">Speak to an Expert</Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
