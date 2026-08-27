export default function WhatsAppButton() {
    const whatsappNumber = '8801712345678';

    const whatsappMessage =
        "Hi, I'm interested in your properties. Can you help me?";

    const whatsappLink =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            whatsappMessage
        )}`;

    return (
        <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="
                fixed
                bottom-4 right-4
                sm:bottom-5 sm:right-5
                lg:bottom-6 lg:right-6
                z-50

                group
                flex items-center justify-center

                w-12 h-12
                sm:w-14 sm:h-14
                lg:w-14 lg:h-14

                rounded-full
                bg-green-500
                hover:bg-green-600
                active:scale-95

                text-white
                shadow-lg
                hover:shadow-xl

                transition-all
                duration-200
            "
        >
            {/* WhatsApp icon */}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="
                    w-6 h-6
                    sm:w-7 sm:h-7
                    lg:w-7 lg:h-7
                "
            >
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.39 1.26 4.81L2 22l5.42-1.42a9.87 9.87 0 0 0 4.62 1.18h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.03h-.01a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.06.8.82-2.99-.2-.31a8.08 8.08 0 0 1-1.25-4.31c0-4.47 3.64-8.11 8.13-8.11 2.17 0 4.2.85 5.74 2.39a8.06 8.06 0 0 1 2.38 5.73c0 4.47-3.64 8.11-8.12 8.11zm4.45-6.07c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.44-1.34-1.68-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.48-.4-.42-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.13 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z" />
            </svg>

            {/* Desktop tooltip */}
            <span
                className="
                    absolute
                    right-full
                    mr-3
                    hidden lg:block

                    whitespace-nowrap
                    rounded-lg
                    bg-slate-900
                    px-3 py-2
                    text-sm
                    font-medium
                    text-white

                    opacity-0
                    translate-x-2
                    pointer-events-none

                    group-hover:opacity-100
                    group-hover:translate-x-0

                    transition-all
                    duration-200
                "
            >
                Chat on WhatsApp
            </span>
        </a>
    );
}