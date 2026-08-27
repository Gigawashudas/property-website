'use client';

import { useState } from 'react';

export default function InquiryForm({ propertyTitle }) {
    const [status, setStatus] = useState('idle'); // idle | sending | success | error

    async function handleSubmit(e) {
        e.preventDefault();
        setStatus('sending');

        const formData = new FormData(e.target);
        formData.append('access_key', process.env.NEXT_PUBLIC_WEB3FORMS_KEY);
        formData.append('subject', `Inquiry about: ${propertyTitle}`);

        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData,
            });
            const result = await res.json();

            if (result.success) {
                setStatus('success');
                e.target.reset();
            } else {
                setStatus('error');
            }
        } catch (err) {
            setStatus('error');
        }
    }

    return (
        <div className="border rounded-lg p-6 mt-8">
            <h2 className="text-xl font-semibold mb-4">Interested in this property?</h2>

            {status === 'success' ? (
                <p className="text-green-600">Thanks!Your message has been sent — we&apos; ll get back to you soon.</p>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        required
                        className="border rounded px-3 py-2 w-full"
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        required
                        className="border rounded px-3 py-2 w-full"
                    />
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Your Phone (optional)"
                        className="border rounded px-3 py-2 w-full"
                    />
                    <textarea
                        name="message"
                        placeholder="I'm interested in this property..."
                        required
                        rows={4}
                        className="border rounded px-3 py-2 w-full"
                    />

                    <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
                    >
                        {status === 'sending' ? 'Sending...' : 'Send Inquiry'}
                    </button>

                    {status === 'error' && (
                        <p className="text-red-600 text-sm">Something went wrong. Please try again.</p>
                    )}
                </form>
            )}
        </div>
    );
}