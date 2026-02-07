import React from 'react'

export default function TermsConditionsPage() {
    return (
        <div className="policy-page">
            <section className="section bg-light" style={{ padding: '6rem 0' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <h1 style={{ marginBottom: '3rem' }}>Terms & Conditions</h1>
                    <div className="rich-text" style={{ fontSize: '1rem', color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                        <h3 style={{ color: 'var(--color-primary)', marginTop: '2.5rem', marginBottom: '1rem' }}>1. Intellectual Property</h3>
                        <p style={{ marginBottom: '1.5rem' }}>All technical specifications, product names, and researcher data on this website are the intellectual property of Star Hi Herbs Pvt Ltd.</p>

                        <h3 style={{ color: 'var(--color-primary)', marginTop: '2.5rem', marginBottom: '1rem' }}>2. Product Information</h3>
                        <p style={{ marginBottom: '1.5rem' }}>While we strive for accuracy, technical specifications listed on the website are for informational purposes. Final specifications are provided in the official Certificate of Analysis (CoA) for each batch.</p>

                        <h3 style={{ color: 'var(--color-primary)', marginTop: '2.5rem', marginBottom: '1rem' }}>3. Limitation of Liability</h3>
                        <p style={{ marginBottom: '1.5rem' }}>Star Hi Herbs shall not be liable for any indirect or consequential damages arising from the use of its products in improper formulations.</p>
                    </div>
                </div>
            </section>
        </div>
    )
}
