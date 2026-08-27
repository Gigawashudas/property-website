'use client';

import { useState } from 'react';

export default function ContactPage() {
    const [status, setStatus] = useState('idle');

    async function handleSubmit(e) {
        e.preventDefault();
        setStatus('sending');

        const form = e.currentTarget;
        const formData = new FormData(form);

        const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

        if (!accessKey) {
            console.error('NEXT_PUBLIC_WEB3FORMS_KEY is missing');
            setStatus('error');
            return;
        }

        formData.append('access_key', accessKey);
        formData.append('subject', 'New Contact Message - PrimeEstate');
        formData.append('from_name', 'PrimeEstate Website');
        formData.append('replyto', formData.get('email'));

        try {
            const res = await fetch(
                'https://api.web3forms.com/submit',
                {
                    method: 'POST',
                    body: formData,
                }
            );

            const result = await res.json();

            console.log('Web3Forms response:', result);

            if (result.success) {
                setStatus('success');
                form.reset();
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Web3Forms error:', error);
            setStatus('error');
        }
    }

    return (
        <main className="min-h-screen bg-slate-50">
            {/* Hero */}
            <section className="bg-slate-900 py-20">
                <div className="max-w-6xl mx-auto px-4 text-center">
                    <p className="text-emerald-400 font-semibold mb-3">
                        CONTACT US
                    </p>

                    <h1 className="text-4xl sm:text-5xl font-bold text-white">
                        Get in Touch
                    </h1>

                    <p className="text-slate-300 mt-4 max-w-2xl mx-auto">
                        Have a question about a property or need help finding
                        your next home? Send us a message.
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="max-w-6xl mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                    {/* Contact information */}
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900">
                            Let&apos;s talk
                        </h2>

                        <p className="mt-4 text-slate-600 leading-relaxed">
                            Whether you&apos;re looking to buy, rent, or sell a
                            property, our team is here to help.
                        </p>

                        <div className="mt-8 space-y-4">

                            <div className="bg-white border border-slate-100 rounded-xl p-5">
                                <p className="text-sm text-slate-500">
                                    Phone
                                </p>

                                <a
                                    href="tel:+8801810013848"
                                    className="text-lg font-semibold text-slate-900 hover:text-emerald-600"
                                >
                                    +880 1810-013848
                                </a>
                            </div>

                            <div className="bg-white border border-slate-100 rounded-xl p-5">
                                <p className="text-sm text-slate-500">
                                    Email
                                </p>

                                <a
                                    href="mailto:hreevud@gmail.com"
                                    className="text-lg font-semibold text-slate-900 hover:text-emerald-600"
                                >
                                    hreevud@gmail.com
                                </a>
                            </div>

                            <div className="bg-white border border-slate-100 rounded-xl p-5">
                                <p className="text-sm text-slate-500">
                                    Location
                                </p>

                                <p className="text-lg font-semibold text-slate-900">
                                    Dhaka, Bangladesh
                                </p>
                            </div>

                            <a
                                href="https://wa.me/8801810013848"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block text-center bg-emerald-600 text-white font-medium py-3 rounded-lg hover:bg-emerald-700 transition"
                            >
                                Chat with us on WhatsApp
                            </a>
                        </div>
                    </div>

                    {/* Contact form */}
                    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 sm:p-8">

                        <h2 className="text-2xl font-bold text-slate-900">
                            Send us a message
                        </h2>

                        <p className="text-slate-500 mt-2">
                            We&apos;ll get back to you as soon as possible.
                        </p>

                        {status === 'success' ? (
                            <div className="mt-8 rounded-lg bg-emerald-50 border border-emerald-200 p-5">
                                <p className="font-semibold text-emerald-700">
                                    Message sent successfully!
                                </p>

                                <p className="text-sm text-emerald-600 mt-1">
                                    Thank you for contacting PrimeEstate.
                                    We&apos;ll get back to you soon.
                                </p>

                                <button
                                    onClick={() => setStatus('idle')}
                                    className="mt-4 text-sm font-medium text-emerald-700 hover:underline"
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className="mt-6 space-y-4"
                            >
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Your Name"
                                        required
                                        className="border border-slate-200 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Your Email"
                                        required
                                        className="border border-slate-200 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Phone
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="Your Phone"
                                        className="border border-slate-200 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Message
                                    </label>

                                    <textarea
                                        name="message"
                                        placeholder="How can we help you?"
                                        required
                                        rows={6}
                                        className="border border-slate-200 rounded-lg px-4 py-3 w-full resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="w-full bg-emerald-600 text-white font-semibold py-3 rounded-lg hover:bg-emerald-700 transition disabled:opacity-50"
                                >
                                    {status === 'sending'
                                        ? 'Sending...'
                                        : 'Send Message'}
                                </button>

                                {status === 'error' && (
                                    <p className="text-red-600 text-sm">
                                        Something went wrong. Please try
                                        again.
                                    </p>
                                )}
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}