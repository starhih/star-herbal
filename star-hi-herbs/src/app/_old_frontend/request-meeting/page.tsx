import React from 'react'

export default function RequestMeetingPage() {
    return (
        <div className="request-page">
            <section className="section bg-primary" style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '6rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ color: 'white', fontSize: '3rem' }}>Connect with our Technical Team</h1>
                    <p style={{ opacity: 0.9, marginTop: '1rem' }}>Schedule a virtual or in-person session with our formulation experts.</p>
                </div>
            </section>

            <section className="section">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div style={{ backgroundColor: 'white', padding: '4rem', borderRadius: '12px', border: '1px solid var(--color-border)' }}>
                        <form style={{ display: 'grid', gap: '2rem' }}>
                            <div>
                                <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Meeting Objective *</label>
                                <select style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px' }}>
                                    <option>Technical Formulation Discussion</option>
                                    <option>New Product Development (NPD)</option>
                                    <option>Supply Chain & Logistics</option>
                                    <option>Global Regulatory Support</option>
                                </select>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div>
                                    <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Preferred Date</label>
                                    <input type="date" style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px' }} />
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Preferred Timezone</label>
                                    <input type="text" style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px' }} placeholder="e.g. GMT+5:30" />
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ padding: '1.2rem' }}>Request Appointment</button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    )
}
