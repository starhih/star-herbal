import { getPayload } from 'payload'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import config from '@/payload.config'

export default async function HomePage() {
  const payload = await getPayload({ config })

  // Fetch data for the homepage
  const { docs: categories } = await payload.find({
    collection: 'categories',
    limit: 6,
    sort: 'count',
  })

  const { docs: featuredProducts } = await payload.find({
    collection: 'products',
    where: {
      featured: { equals: true },
    },
    limit: 4,
  })

  const { docs: recentPosts } = await payload.find({
    collection: 'blog-posts',
    limit: 3,
    sort: '-publishedAt',
  })

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero" style={{
        position: 'relative',
        height: '80vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(rgba(10, 77, 51, 0.7), rgba(10, 77, 51, 0.4)), url("https://images.unsplash.com/photo-1512149177596-f817c7ef5d4c?auto=format&fit=crop&q=80&w=1920") no-repeat center/cover'
      }}>
        <div className="container animate-fade">
          <div style={{ maxWidth: '700px', color: 'var(--color-white)' }}>
            <span className="serif" style={{ color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '1rem', display: 'block' }}>
              Quality You Can Trust
            </span>
            <h1 style={{ color: 'var(--color-white)', fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: '1.1', marginBottom: '1.5rem' }}>
              Purity in Every <span style={{ color: 'var(--color-accent-light)' }}>Extract</span>
            </h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2.5rem', opacity: '0.9' }}>
              International manufacturers of premium standardized herbal extracts, supporting global health and wellness since 2004.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <Link href="/products" className="btn btn-primary">Our Products</Link>
              <Link href="/about" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>Our Story</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="section bg-light" style={{ backgroundColor: '#fdfbf7' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="serif" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Sourcing the Best of Nature</h2>
            <div style={{ width: '60px', height: '3px', backgroundColor: 'var(--color-accent)', margin: '0 auto' }}></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
            {(categories as any[]).map((cat) => (
              <Link href={`/collections/${cat.slug}`} key={cat.id} className="card animate-fade-up">
                <div style={{ position: 'relative', height: '300px', overflow: 'hidden' }}>
                  <Image
                    src={cat.homepageImageUrl || cat.imageUrl || '/placeholder-category.jpg'}
                    alt={cat.name}
                    fill
                    style={{ objectFit: 'cover' }}
                    className="hover-zoom"
                  />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '2rem', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', color: 'white' }}>
                    <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>{cat.name}</h3>
                    <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>{cat.count || 0} Products</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Branded Ingredients Promo */}
      <section className="section" style={{ padding: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))' }}>
          <div style={{ position: 'relative', height: '600px' }}>
            <Image
              src="https://images.unsplash.com/photo-1540331547168-8b63109225b7?auto=format&fit=crop&q=80&w=1200"
              alt="Research and Innovation"
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '6rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h2 className="serif" style={{ color: 'white', fontSize: '2.5rem', marginBottom: '1.5rem' }}>Science-Backed Branded <br />Ingredients</h2>
            <p style={{ fontSize: '1.1rem', marginBottom: '2.5rem', opacity: 0.9, lineHeight: '1.8' }}>
              We specialize in clinically validated branded ingredients that offer unique market advantages. Our proprietary extraction processes ensure maximum bioavailability and marker consistency.
            </p>
            <div>
              <Link href="/collections/branded-ingredients" className="btn btn-primary" style={{ backgroundColor: 'var(--color-accent)', borderColor: 'var(--color-accent)' }}>
                Explore Branded Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem' }}>
            <div>
              <h2 className="serif" style={{ fontSize: '2.5rem' }}>Featured Solutions</h2>
              <p style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>Our most sought-after standardized extracts.</p>
            </div>
            <Link href="/products" style={{ color: 'var(--color-primary)', fontWeight: '600' }}>View All Products →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {(featuredProducts as any[]).map((prod) => (
              <div key={prod.id} className="card">
                <div style={{ height: '300px', position: 'relative' }}>
                  <Image src={prod.imageUrl || '/placeholder-product.jpg'} alt={prod.name} fill style={{ objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '2rem', textAlign: 'center' }}>
                  <h4 style={{ marginBottom: '0.5rem' }}>{prod.name}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>{prod.standardization}</p>
                  <Link href={`/products/${prod.slug}`} className="btn btn-outline" style={{ display: 'block' }}>Technical Details</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Knowledge Hub / Blog */}
      <section className="section bg-light">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="serif" style={{ fontSize: '2.5rem' }}>Knowledge Hub</h2>
            <p style={{ color: 'var(--color-text-muted)' }}>Latest insights into herbal science and industry trends.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
            {(recentPosts as any[]).map((post) => (
              <Link href={`/blog/${post.slug}`} key={post.id} className="card" style={{ background: 'white' }}>
                <div style={{ height: '240px', position: 'relative' }}>
                  <Image src={post.imageUrl || '/placeholder-blog.jpg'} alt={post.title} fill style={{ objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '2rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-accent)', fontWeight: '700' }}>
                    {new Date(post.publishedAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                  </span>
                  <h3 style={{ marginTop: '0.5rem', marginBottom: '1rem', fontSize: '1.3rem' }}>{post.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
