import React from 'react'
import Image from 'next/image'

export default function ContactPage() {
    return (
        <div className="contact-page">
            <section className="section bg-light" style={{ padding: '8rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>Get in Touch</h1>
                    <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>
                        Whether you are looking for technical documentation, a sample for trial, or a long-term supply partner, we are here to help.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '5rem' }}>
                        {/* Contact Info */}
                        <div>
                            <div style={{ marginBottom: '3rem' }}>
                                <h3 style={{ marginBottom: '1.5rem' }}>Global Headquarters</h3>
                                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                                    Star Hi Herbs Pvt Ltd.<br />
                                    No. 123, Herbal Valley, Phase II,<br />
                                    Electronic City, Bangalore - 560100<br />
                                    Karnataka, India
                                </p>
                            </div>

                            <div style={{ marginBottom: '3rem' }}>
                                <h3 style={{ marginBottom: '1.5rem' }}>Direct Contact</h3>
                                <p style={{ marginBottom: '0.5rem' }}><strong>Email:</strong> sales@starhiherbs.com</p>
                                <p style={{ marginBottom: '0.5rem' }}><strong>Phone:</strong> +91 80 1234 5678</p>
                                <p><strong>WhatsApp:</strong> +91 98765 43210</p>
                            </div>

                            <div style={{ padding: '2rem', backgroundColor: 'var(--color-accent-light)', borderRadius: '8px' }}>
                                <h4 style={{ marginBottom: '1rem' }}>Interested in a specific service?</h4>
                                <ul style={{ fontSize: '0.9rem', display: 'grid', gap: '0.5rem' }}>
                                    <li><a href="/request-quote" style={{ color: 'var(--color-primary)', fontWeight: '600' }}>→ Request a Quotation</a></li>
                                    <li><a href="/request-sample" style={{ color: 'var(--color-primary)', fontWeight: '600' }}>→ Request a Product Sample</a></li>
                                    <li><a href="/request-meeting" style={{ color: 'var(--color-primary)', fontWeight: '600' }}>→ Schedule a Technical Meeting</a></li>
                                </ul>
                            </div>
                        </div>

                        {/* Simple Contact Form */}
                        <div style={{ backgroundColor: 'white', padding: '4rem', borderRadius: '12px', border: '1px solid var(--color-border)', boxShadow: '0 10px 40px rgba(0,0,0,0.03)' }}>
                            <h3 style={{ marginBottom: '2rem' }}>Send us a Message</h3>
                            <form style={{ display: 'grid', gap: '1.5rem' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <div>
                                        <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Full Name *</label>
                                        <input type="text" style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px' }} placeholder="John Doe" required />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Work Email *</label>
                                        <input type="email" style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px' }} placeholder="john@company.com" required />
                                    </div>
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Subject</label>
                                    <select style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px' }}>
                                        <option>General Inquiry</option>
                                        <option>Technical Support</option>
                                        <option>Logistics & Tracking</option>
                                        <option>Partnership Interest</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Message *</label>
                                    <textarea style={{ width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: '4px', height: '150px' }} placeholder="Tell us about your requirements..."></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary" style={{ padding: '1.2rem' }}>Send Message</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
