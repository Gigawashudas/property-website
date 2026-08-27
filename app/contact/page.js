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
        <main className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">

            {/* Hero */}
            <section className="bg-slate-900 dark:bg-slate-950 py-14 sm:py-18 md:py-20 lg:py-24 border-b border-transparent dark:border-slate-800">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

                    <p className="text-emerald-400 text-sm sm:text-base font-semibold mb-3">
                        CONTACT US
                    </p>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                        Get in Touch
                    </h1>

                    <p className="text-sm sm:text-base text-slate-300 mt-4 max-w-2xl mx-auto leading-relaxed">
                        Have a question about a property or need help finding
                        your next home? Send us a message.
                    </p>

                </div>
            </section>

            {/* Content */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-16 lg:py-20">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-14">

                    {/* Contact Information */}
                    <div>

                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                            Let&apos;s talk
                        </h2>

                        <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                            Whether you&apos;re looking to buy, rent, or sell a
                            property, our team is here to help.
                        </p>

                        <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">

                            {/* Phone */}
                            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-4 sm:p-5 transition-colors">
                                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                    Phone
                                </p>

                                <a
                                    href="tel:+8801810013848"
                                    className="inline-block mt-1 text-base sm:text-lg font-semibold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 break-all"
                                >
                                    +880 1810-013848
                                </a>
                            </div>

                            {/* Email */}
                            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-4 sm:p-5 transition-colors">
                                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                    Email
                                </p>

                                <a
                                    href="mailto:hreevud@gmail.com"
                                    className="inline-block mt-1 text-base sm:text-lg font-semibold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 break-all"
                                >
                                    hreevud@gmail.com
                                </a>
                            </div>

                            {/* Location */}
                            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-4 sm:p-5 transition-colors">
                                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                    Location
                                </p>

                                <p className="mt-1 text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
                                    Dhaka, Bangladesh
                                </p>
                            </div>

                            {/* WhatsApp */}
                            <a
                                href="https://wa.me/8801810013848"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full text-center bg-emerald-600 text-white text-sm sm:text-base font-semibold py-3 sm:py-3.5 px-4 rounded-lg hover:bg-emerald-700 transition"
                            >
                                Chat with us on WhatsApp
                            </a>

                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm dark:shadow-none p-5 sm:p-6 md:p-8 transition-colors">

                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                            Send us a message
                        </h2>

                        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-2">
                            We&apos;ll get back to you as soon as possible.
                        </p>

                        {/* Success */}
                        {status === 'success' ? (
                            <div className="mt-6 sm:mt-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 p-4 sm:p-5">

                                <p className="font-semibold text-emerald-700 dark:text-emerald-400 text-sm sm:text-base">
                                    Message sent successfully!
                                </p>

                                <p className="text-sm text-emerald-600 dark:text-emerald-300 mt-1 leading-relaxed">
                                    Thank you for contacting PrimeEstate.
                                    We&apos;ll get back to you soon.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => setStatus('idle')}
                                    className="mt-4 text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
                                >
                                    Send another message
                                </button>

                            </div>
                        ) : (

                            <form
                                onSubmit={handleSubmit}
                                className="mt-5 sm:mt-6 space-y-4"
                            >

                                {/* Name */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                        Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Your Name"
                                        required
                                        autoComplete="name"
                                        className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg px-3.5 sm:px-4 py-3 w-full text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Your Email"
                                        required
                                        autoComplete="email"
                                        className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg px-3.5 sm:px-4 py-3 w-full text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                        Phone
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="Your Phone"
                                        autoComplete="tel"
                                        className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg px-3.5 sm:px-4 py-3 w-full text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                    />
                                </div>

                                {/* Message */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                        Message
                                    </label>

                                    <textarea
                                        name="message"
                                        placeholder="How can we help you?"
                                        required
                                        rows={5}
                                        className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg px-3.5 sm:px-4 py-3 w-full text-sm sm:text-base resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                    />
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="w-full bg-emerald-600 text-white font-semibold text-sm sm:text-base py-3 sm:py-3.5 px-4 rounded-lg hover:bg-emerald-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {status === 'sending'
                                        ? 'Sending...'
                                        : 'Send Message'}
                                </button>

                                {/* Error */}
                                {status === 'error' && (
                                    <div className="rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 p-3">
                                        <p className="text-red-600 dark:text-red-400 text-sm leading-relaxed">
                                            Something went wrong. Please try
                                            again.
                                        </p>
                                    </div>
                                )}

                            </form>
                        )}

                    </div>
                </div>
            </section>
        </main>
    );
}