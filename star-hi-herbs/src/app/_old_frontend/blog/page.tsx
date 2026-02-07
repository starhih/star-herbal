import { getPayload } from 'payload'
import React from 'react'
import config from '@/payload.config'
import Image from 'next/image'
import Link from 'next/link'

export default async function BlogPage() {
    const payload = await getPayload({ config })

    const { docs: posts } = await payload.find({
        collection: 'blog-posts',
        sort: '-publishedAt',
        limit: 12,
    })

    const { docs: categories } = await payload.find({
        collection: 'blog-categories',
    })

    return (
        <div className="blog-page">
            <section className="page-hero bg-light" style={{ padding: '6rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>Knowledge Hub</h1>
                    <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-muted)' }}>
                        Deep dives into phyto-chemistry, industry trends, and the science of herbal wellness.
                    </p>
                </div>
            </section>

            {/* Categories Filter Bar */}
            <section style={{ borderBottom: '1px solid var(--color-border)', marginBottom: '4rem' }}>
                <div className="container">
                    <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', padding: '1rem 0' }}>
                        <Link href="/blog" style={{ fontWeight: '700', color: 'var(--color-primary)' }}>All Posts</Link>
                        {categories.map(cat => (
                            <Link key={cat.id} href={`/blog/category/${cat.slug}`} className="nav-link">{cat.name}</Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Posts Grid */}
            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '3rem' }}>
                        {posts.map((post: any) => (
                            <article key={post.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                                <Link href={`/blog/${post.slug}`} className="card-image" style={{ height: '240px' }}>
                                    <Image
                                        src={post.imageUrl || '/placeholder-blog.jpg'}
                                        alt={post.title}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                    />
                                </Link>
                                <div className="card-content" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.75rem', fontWeight: '700', color: 'var(--color-accent)' }}>
                                        <span>{post.category?.name || 'Article'}</span>
                                        <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                                    </div>
                                    <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', flex: 1 }}>
                                        <Link href={`/blog/${post.slug}`} style={{ color: 'var(--color-primary)' }}>{post.title}</Link>
                                    </h3>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                                        {post.excerpt?.substring(0, 150)}...
                                    </p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
                                        {post.author?.imageUrl && <Image src={post.author.imageUrl} alt={post.author.name} width={32} height={32} style={{ borderRadius: '50%' }} />}
                                        <span style={{ fontSize: '0.8rem', fontWeight: '600' }}>By {post.author?.name}</span>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
