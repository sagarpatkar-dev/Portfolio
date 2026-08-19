export default function Navbar() {
    return <nav
        className="relative z-10 mx-auto flex h-[78px] w-[min(1380px,calc(100%-40px))] items-center justify-between md:h-[92px] md:w-[min(1380px,calc(100%-72px))]">
        <a href="#top" className="flex items-center gap-3 font-extrabold"><span
            className="grid size-9 place-items-center rounded-[10px] border border-violet-400/70 bg-violet-400/10 text-violet-200">SP</span>Sagar
            Patkar</a>
        <div className="hidden items-center gap-7 text-[13px] text-slate-200 md:flex"><a href="#top">Home</a><a
            href="#work">Work</a><a href="#projects">Projects</a><a href="#about">About</a><a
            href="mailto:hello@example.com"
            className="rounded-lg bg-gradient-to-br from-violet-600 to-violet-400 px-4 py-2.5 font-bold shadow-lg shadow-violet-600/25">Let&apos;s
            connect</a></div>
    </nav>;
}
