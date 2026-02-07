import React from 'react'

export default function RequestQuotePage() {
    return (
        <div className="request-page">
            <section className="section bg-primary" style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '6rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ color: 'white', fontSize: '3rem' }}>Request for Quotation</h1>
                    <p style={{ opacity: 0.9, marginTop: '1rem' }}>Get a customized commercial proposal for your specific volume requirements.</p>
                </div>
            </section>

            <section className="section">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div style={{ backgroundColor: 'white', padding: '4rem', borderRadius: '12px', border: '1px solid var(--color-border)' }}>
                        <form style={{ display: 'grid', gap: '2rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div>
                                    <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Product Name *</label>
                                    <input type="text" style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px' }} placeholder="e.g. Ashwagandha Extract 5%" required />
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Estimated Quantity (KG)</label>
                                    <input type="number" style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px' }} placeholder="e.g. 500" />
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div>
                                    <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Company Name *</label>
                                    <input type="text" style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px' }} required />
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Country *</label>
                                    <input type="text" style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px' }} required />
                                </div>
                            </div>

                            <div>
                                <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Specifications or Packaging Requirements</label>
                                <textarea style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px', height: '100px' }} placeholder="Any specific requirements..."></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ padding: '1.2rem' }}>Submit Quote Request</button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    )
}
