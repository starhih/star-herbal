import React from 'react'

export default function RequestSamplePage() {
    return (
        <div className="request-page">
            <section className="section" style={{ backgroundColor: 'var(--color-accent)', color: 'white', padding: '6rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ color: 'white', fontSize: '3rem' }}>Product Sample Request</h1>
                    <p style={{ opacity: 0.9, marginTop: '1rem' }}>Evaluate our quality by requesting a 10g-20g trial sample.</p>
                </div>
            </section>

            <section className="section">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div style={{ backgroundColor: 'white', padding: '4rem', borderRadius: '12px', border: '1px solid var(--color-border)' }}>
                        <form style={{ display: 'grid', gap: '2rem' }}>
                            <div>
                                <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Select Product *</label>
                                <input type="text" style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px' }} placeholder="e.g. Turmeric Curcumin 95%" required />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div>
                                    <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Full Name *</label>
                                    <input type="text" style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px' }} required />
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Delivery Address *</label>
                                    <input type="text" style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px' }} required />
                                </div>
                            </div>

                            <div>
                                <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Application of the Product</label>
                                <textarea style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px', height: '100px' }} placeholder="How will you use this ingredient?"></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ padding: '1.2rem' }}>Request My Sample</button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    )
}
