const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer id="contact" className="border-t border-slate-700/60 py-7 text-xs text-slate-400">
            <div
                className="mx-auto flex w-[min(1380px,calc(100%-40px))] flex-col gap-3 sm:flex-row sm:justify-between md:w-[min(1380px,calc(100%-72px))]">
                <span>© {currentYear} Sagar Patkar</span><a href="mailto:hello@example.com">Let&apos;s build something
                →</a>
            </div>
        </footer>
    );
};

export default Footer;
