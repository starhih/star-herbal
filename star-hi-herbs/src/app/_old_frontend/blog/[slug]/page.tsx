import { getPayload } from 'payload'
import React from 'react'
import config from '@/payload.config'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@/components/RichText'

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const payload = await getPayload({ config })

    const { docs: posts } = await payload.find({
        collection: 'blog-posts',
        where: {
            slug: { equals: slug },
        },
        limit: 1,
    })

    if (!posts.length) return notFound()
    const post = posts[0] as any

    return (
        <article className="post-page">
            <header className="section" style={{ padding: '6rem 0 4rem' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <Link href="/blog" style={{ textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '2px', color: 'var(--color-secondary)' }}>Back to Blog</Link>
                    <h1 style={{ fontSize: '3.5rem', margin: '1.5rem 0' }}>{post.title}</h1>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2rem', color: 'var(--color-text-muted)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                            {post.author?.imageUrl && <Image src={post.author.imageUrl} alt={post.author.name} width={40} height={40} style={{ borderRadius: '50%' }} />}
                            <span style={{ fontWeight: '600', color: 'var(--color-text)' }}>{post.author?.name}</span>
                        </div>
                        <span>•</span>
                        <span>{new Date(post.publishedAt).toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
                        <span>•</span>
                        <span>{post.category?.name}</span>
                    </div>
                </div>
            </header>

            <section className="container" style={{ maxWidth: '1000px', marginBottom: '4rem' }}>
                <div style={{ position: 'relative', height: '600px', borderRadius: '12px', overflow: 'hidden' }}>
                    <Image
                        src={post.imageUrl || '/placeholder-blog.jpg'}
                        alt={post.title}
                        fill
                        style={{ objectFit: 'cover' }}
                    />
                </div>
            </section>

            <section className="section">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <RichText content={post.content} />

                    {/* Author Bio */}
                    {post.author && (
                        <div style={{ marginTop: '6rem', padding: '3rem', backgroundColor: '#f9f7f2', borderRadius: '8px', display: 'flex', gap: '2rem', alignItems: 'center' }}>
                            <div style={{ position: 'relative', width: '100px', height: '100px', flexShrink: 0 }}>
                                <Image src={post.author.imageUrl || '/placeholder.jpg'} alt={post.author.name} fill style={{ borderRadius: '50%', objectFit: 'cover' }} />
                            </div>
                            <div>
                                <h4 style={{ marginBottom: '0.5rem' }}>About {post.author.name}</h4>
                                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: '1.5' }}>{post.author.bio}</p>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Featured CTA */}
            <section className="section bg-light">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h3 style={{ marginBottom: '2rem' }}>Subscribe to our Technical Newsletter</h3>
                    <p style={{ marginBottom: '2.5rem', color: 'var(--color-text-muted)' }}>Get quarterly updates on herbal research and new ingredient launches.</p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                        <input type="email" placeholder="Your work email" style={{ padding: '1rem 2rem', border: '1px solid var(--color-border)', borderRadius: '4px', width: '300px' }} />
                        <button className="btn btn-primary">Subscribe</button>
                    </div>
                </div>
            </section>
        </article>
    )
}
