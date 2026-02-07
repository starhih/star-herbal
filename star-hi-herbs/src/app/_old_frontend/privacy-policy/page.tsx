import React from 'react'

export default function PrivacyPolicyPage() {
    return (
        <div className="policy-page">
            <section className="section bg-light" style={{ padding: '6rem 0' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <h1 style={{ marginBottom: '3rem' }}>Privacy Policy</h1>
                    <div className="rich-text" style={{ fontSize: '1rem', color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                        <p style={{ marginBottom: '1.5rem' }}>Last Updated: February 2026</p>
                        <h3 style={{ color: 'var(--color-primary)', marginTop: '2.5rem', marginBottom: '1rem' }}>1. Data Collection</h3>
                        <p style={{ marginBottom: '1.5rem' }}>We collect information necessary to process your inquiries, sample requests, and meeting appointments. This includes your name, work email, and company details.</p>

                        <h3 style={{ color: 'var(--color-primary)', marginTop: '2.5rem', marginBottom: '1rem' }}>2. Use of Information</h3>
                        <p style={{ marginBottom: '1.5rem' }}>The information provided is used exclusively to respond to your technical and commercial inquiries. We do not share your data with third-party marketing agencies.</p>

                        <h3 style={{ color: 'var(--color-primary)', marginTop: '2.5rem', marginBottom: '1rem' }}>3. Data Security</h3>
                        <p style={{ marginBottom: '1.5rem' }}>Our systems employ standard encryption to protect your data during transmission and storage. Access is restricted to authorized personnel in our sales and technical teams.</p>
                    </div>
                </div>
            </section>
        </div>
    )
}
