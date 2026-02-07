import { getPayload } from 'payload'
import React from 'react'
import config from '@/payload.config'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const payload = await getPayload({ config })

    // 1. Fetch the category
    const { docs: categories } = await payload.find({
        collection: 'categories',
        where: {
            slug: { equals: slug },
        },
        limit: 1,
    })

    if (!categories.length) return notFound()
    const category = categories[0]

    // 2. Fetch products in this category
    const { docs: products } = await payload.find({
        collection: 'products',
        where: {
            category: { equals: category.id },
        },
        limit: 100,
    })

    return (
        <div className="category-page">
            {/* Category Hero */}
            <section className="hero" style={{
                position: 'relative',
                height: '60vh',
                display: 'flex',
                alignItems: 'center',
                background: `linear-gradient(rgba(10, 77, 51, 0.7), rgba(10, 77, 51, 0.4)), url("${category.heroImageUrl || category.imageUrl || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1920'}") no-repeat center/cover`
            }}>
                <div className="container" style={{ color: 'white' }}>
                    <span style={{ color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: '600' }}>
                        Product Collection
                    </span>
                    <h1 style={{ color: 'white', fontSize: '3.5rem', marginBottom: '1.5rem' }}>{category.name}</h1>
                    <p style={{ maxWidth: '700px', fontSize: '1.1rem', opacity: 0.9 }}>
                        {category.description}
                    </p>
                </div>
            </section>

            {/* Products Grid */}
            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2.5rem' }}>
                        {products.map((prod: any) => (
                            <div key={prod.id} className="card">
                                <div className="card-image" style={{ height: '300px' }}>
                                    <Image
                                        src={prod.imageUrl || '/placeholder-prod.jpg'}
                                        alt={prod.name}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                    />
                                    {prod.productType === 'branded' && (
                                        <div style={{ position: 'absolute', top: '1rem', right: '1rem', backgroundColor: 'var(--color-accent)', padding: '0.4rem 0.8rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: '700', color: 'white' }}>
                                            BRANDED
                                        </div>
                                    )}
                                </div>
                                <div className="card-content" style={{ textAlign: 'center' }}>
                                    <h3 style={{ margin: '0 0 1rem', fontSize: '1.2rem' }}>{prod.name}</h3>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem', minHeight: '3em' }}>
                                        {prod.shortDescription}
                                    </p>
                                    <Link href={`/products/${prod.slug}`} className="btn btn-outline" style={{ width: '100%', fontSize: '0.8rem' }}>
                                        View Specifications
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {products.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '5rem 0' }}>
                            <p style={{ color: 'var(--color-text-muted)' }}>No products found in this category currently.</p>
                            <Link href="/products" className="btn btn-primary" style={{ marginTop: '2rem' }}>Browse All Products</Link>
                        </div>
                    )}
                </div>
            </section>

            {/* FAQs Section (if available) */}
            {category.faqs && category.faqs.length > 0 && (
                <section className="section bg-light" style={{ backgroundColor: '#fdfbf7' }}>
                    <div className="container">
                        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                            <h2 style={{ fontSize: '2.5rem' }}>Frequently Asked Questions</h2>
                            <div style={{ width: '60px', height: '3px', backgroundColor: 'var(--color-accent)', margin: '1rem auto' }}></div>
                        </div>
                        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                            {category.faqs.map((faq: any, idx: number) => (
                                <div key={idx} style={{ marginBottom: '2rem', padding: '2rem', backgroundColor: 'white', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
                                    <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>{faq.question}</h4>
                                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    )
}
