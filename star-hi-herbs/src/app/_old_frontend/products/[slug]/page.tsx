import { getPayload } from 'payload'
import React from 'react'
import config from '@/payload.config'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@/components/RichText'

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const payload = await getPayload({ config })

    const { docs: products } = await payload.find({
        collection: 'products',
        where: {
            slug: { equals: slug },
        },
        limit: 1,
    })

    if (!products.length) return notFound()
    const prod = products[0] as any

    return (
        <div className="product-page">
            {/* Breadcrumbs */}
            <nav className="container" style={{ padding: '1rem 2rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                <Link href="/">Home</Link> / <Link href="/products">Products</Link> / <Link href={`/collections/${prod.category?.slug}`}>{prod.category?.name}</Link> / {prod.name}
            </nav>

            <section className="section" style={{ paddingTop: '2rem' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '4rem' }}>
                        {/* Image Section */}
                        <div>
                            <div style={{ position: 'relative', height: '500px', backgroundColor: 'white', border: '1px solid var(--color-border)', borderRadius: '8px', overflow: 'hidden', marginBottom: '1rem' }}>
                                <Image
                                    src={prod.imageUrl || '/placeholder-prod.jpg'}
                                    alt={prod.name}
                                    fill
                                    style={{ objectFit: 'contain', padding: '2rem' }}
                                />
                            </div>
                            {prod.gallery && prod.gallery.length > 0 && (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                                    {prod.gallery.map((item: any, idx: number) => (
                                        <div key={idx} style={{ position: 'relative', height: '100px', border: '1px solid var(--color-border)', borderRadius: '4px', cursor: 'pointer' }}>
                                            <Image src={item.imageUrl || '/placeholder.jpg'} alt={`${prod.name} gallery ${idx}`} fill style={{ objectFit: 'cover' }} />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Info Section */}
                        <div>
                            <span style={{ color: 'var(--color-secondary)', fontWeight: '700', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                                {prod.category?.name}
                            </span>
                            <h1 style={{ fontSize: '3rem', margin: '0.5rem 0 1.5rem' }}>{prod.name}</h1>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#f9f7f2', borderRadius: '8px' }}>
                                <div>
                                    <label style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', display: 'block' }}>LATIN NAME</label>
                                    <span style={{ fontStyle: 'italic' }}>{prod.latinName || 'N/A'}</span>
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', display: 'block' }}>PLANT PART</label>
                                    <span>{prod.plantPart || 'N/A'}</span>
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', display: 'block' }}>STANDARDIZATION</label>
                                    <span style={{ fontWeight: '600' }}>{prod.standardization || 'N/A'}</span>
                                </div>
                            </div>

                            <p style={{ fontSize: '1.1rem', marginBottom: '2.5rem', color: 'var(--color-text-muted)' }}>
                                {prod.shortDescription}
                            </p>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <Link href="/request-quote" className="btn btn-primary" style={{ flex: 1, textAlign: 'center' }}>Request Quotation</Link>
                                <Link href="/request-sample" className="btn btn-outline" style={{ flex: 1, textAlign: 'center' }}>Request Sample</Link>
                            </div>

                            {/* Certifications Row */}
                            {prod.certifications && prod.certifications.length > 0 && (
                                <div style={{ marginTop: '3rem' }}>
                                    <p style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--color-text-muted)', marginBottom: '1rem', textTransform: 'uppercase' }}>Available Certifications</p>
                                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                        {prod.certifications.map((cert: any) => (
                                            <div key={cert.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: 'white', border: '1px solid var(--color-border)', borderRadius: '4px' }}>
                                                {cert.imageUrl && <Image src={cert.imageUrl} alt={cert.name} width={20} height={20} />}
                                                <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>{cert.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Tabs / Detailed Content */}
            <section className="section bg-light" style={{ backgroundColor: '#fdfbf7', borderTop: '1px solid var(--color-border)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 350px', gap: '4rem' }}>

                        {/* Main Content Areas */}
                        <div>
                            <div style={{ marginBottom: '4rem' }}>
                                <h2 style={{ marginBottom: '1.5rem' }}>Product Description</h2>
                                <RichText content={prod.description} />
                            </div>

                            {prod.specifications && (
                                <div style={{ marginBottom: '4rem' }}>
                                    <h2 style={{ marginBottom: '1.5rem' }}>Technical Specifications</h2>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
                                        {Object.entries(prod.specifications).map(([key, value]: [string, any]) => (
                                            value && (
                                                <div key={key} style={{ borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                                                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'capitalize' }}>{key}</span>
                                                    <p style={{ fontWeight: '500' }}>{value}</p>
                                                </div>
                                            )
                                        ))}
                                    </div>
                                </div>
                            )}

                            {prod.applications && prod.applications.length > 0 && (
                                <div style={{ marginBottom: '4rem' }}>
                                    <h2 style={{ marginBottom: '1.5rem' }}>Applications</h2>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                                        {prod.applications.map((app: any, idx: number) => (
                                            <div key={idx} className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                                                {app.imageUrl && <div style={{ position: 'relative', height: '80px', marginBottom: '1rem' }}><Image src={app.imageUrl} alt={app.application} fill style={{ objectFit: 'contain' }} /></div>}
                                                <p style={{ fontWeight: '600' }}>{app.application}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Sidebar / Extra Info */}
                        <aside>
                            {prod.documents && prod.documents.length > 0 && (
                                <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', border: '1px solid var(--color-border)', marginBottom: '2rem' }}>
                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Downloads</h3>
                                    {prod.documents.map((doc: any, idx: number) => (
                                        <a key={idx} href={doc.url} target="_blank" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 0', borderBottom: '1px solid #eee' }}>
                                            <span style={{ fontSize: '1.5rem' }}>📄</span>
                                            <div>
                                                <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>{doc.name}</p>
                                                <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>{doc.size || 'PDF'}</span>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            )}

                            {prod.factory && (
                                <div style={{ padding: '2rem', backgroundColor: 'var(--color-primary)', color: 'white', borderRadius: '8px' }}>
                                    <h3 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '1rem' }}>Sourcing & Quality</h3>
                                    <p style={{ fontSize: '0.85rem', opacity: 0.9, marginBottom: '1.5rem' }}>{prod.factory.description}</p>
                                    {prod.factory.imageUrl && <div style={{ position: 'relative', height: '150px' }}><Image src={prod.factory.imageUrl} alt="Factory" fill style={{ objectFit: 'cover', borderRadius: '4px' }} /></div>}
                                </div>
                            )}
                        </aside>
                    </div>
                </div>
            </section>

            {/* Related Products */}
            {prod.relatedProducts && prod.relatedProducts.length > 0 && (
                <section className="section">
                    <div className="container">
                        <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Related Solutions</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                            {prod.relatedProducts.map((rel: any) => (
                                <div key={rel.id} className="card">
                                    <div className="card-image" style={{ height: '200px' }}>
                                        <Image src={rel.imageUrl || '/placeholder.jpg'} alt={rel.name} fill style={{ objectFit: 'cover' }} />
                                    </div>
                                    <div className="card-content" style={{ textAlign: 'center' }}>
                                        <h4 style={{ marginBottom: '1rem' }}>{rel.name}</h4>
                                        <Link href={`/products/${rel.slug}`} className="btn btn-outline" style={{ fontSize: '0.75rem' }}>View Product</Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    )
}
