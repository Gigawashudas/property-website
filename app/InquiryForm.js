'use client';

import { useState } from 'react';

export default function InquiryForm({ propertyTitle }) {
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
        formData.append('subject', `Inquiry about: ${propertyTitle}`);
        formData.append('from_name', 'PrimeEstate Website');

        const email = formData.get('email');

        if (email) {
            formData.append('replyto', email);
        }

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
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-5 sm:p-6 shadow-sm">

            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white mb-2">
                Interested in this property?
            </h2>

            <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
                Send us your details and we&apos;ll get back to you soon.
            </p>

            {status === 'success' ? (
                <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-lg p-4">
                    <p className="font-semibold text-emerald-700 dark:text-emerald-400">
                        Message sent successfully!
                    </p>

                    <p className="text-sm text-emerald-600 dark:text-emerald-500 mt-1 leading-relaxed">
                        Thanks! Your message has been sent — we&apos;ll get back
                        to you soon.
                    </p>

                    <button
                        type="button"
                        onClick={() => setStatus('idle')}
                        className="mt-4 text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                        Send another inquiry
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">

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
                            className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg px-3.5 py-3 w-full text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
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
                            className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg px-3.5 py-3 w-full text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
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
                            placeholder="Your Phone (optional)"
                            autoComplete="tel"
                            className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg px-3.5 py-3 w-full text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        />
                    </div>

                    {/* Message */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                            Message
                        </label>

                        <textarea
                            name="message"
                            placeholder="I'm interested in this property..."
                            required
                            rows={4}
                            className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg px-3.5 py-3 w-full text-sm sm:text-base resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-5 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {status === 'sending'
                            ? 'Sending...'
                            : 'Send Inquiry'}
                    </button>

                    {/* Error */}
                    {status === 'error' && (
                        <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-lg p-3">
                            <p className="text-red-600 dark:text-red-400 text-sm">
                                Something went wrong. Please try again.
                            </p>
                        </div>
                    )}
                </form>
            )}
        </div>
    );
}