const cards = [["INSURANCE", "Enterprise Insurance Platform", "High-performance insurance workflows built for clarity across complex product journeys.", false], ["AVIATION", "Aviation Operations Platform", "Internal operations tools designed for fast, reliable coordination across teams.", true], ["EDTECH", "Learning Management Platform", "Engaging learning experiences that help learners and instructors stay in flow.", false]];

export default function Work() {
    return <section id="work" className="bg-[#f7f7fb] py-16 text-[#12121d] md:py-24">
        <div className="mx-auto w-[min(1380px,calc(100%-40px))] md:w-[min(1380px,calc(100%-72px))]">
            <div className="mb-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div><span className="font-mono text-[10px] uppercase tracking-wider text-violet-700">● &nbsp; Selected work</span>
                    <h2 className="mt-2 max-w-[550px] text-[35px] leading-[1.15] font-extrabold tracking-[-.06em] md:text-[49px]">Enterprise
                        products that make an <span className="text-violet-700">impact.</span></h2></div>
                <p className="max-w-[420px] text-sm text-slate-600">A selection of platforms and products where I’ve
                    brought complex workflows to life through robust frontend engineering.</p></div>
            <div className="grid gap-[18px] md:grid-cols-3">{cards.map(([tag, title, copy, dark]) => <article
                key={title}
                className="flex min-h-[360px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="p-6"><span
                    className="rounded-full bg-violet-100 px-2 py-1 font-mono text-[10px] text-violet-700">{tag}</span>
                    <h3 className="mt-5 text-xl leading-tight font-extrabold tracking-[-.04em]">{title}</h3><p
                        className="mt-3 text-[13px] text-slate-600">{copy}</p><a href="#projects"
                                                                                 className="mt-5 block text-[13px] font-extrabold text-violet-700">View
                        case study →</a></div>
                <div
                    className={dark ? "mt-auto h-44 bg-gradient-to-br from-[#07131c] to-[#101f35] p-6" : "mt-auto h-44 bg-gradient-to-br from-violet-100 to-sky-100 p-6"}>
                    <div className={dark ? "h-32 rounded-t-xl bg-[#101b2c] p-3" : "h-32 rounded-t-xl bg-white p-3"}><i
                        className="block h-2 w-[45%] rounded bg-slate-300"/><b
                        className="mt-3 block h-7 rounded bg-slate-200"/><b
                        className="mt-3 block h-7 rounded bg-slate-200"/></div>
                </div>
            </article>)}</div>
        </div>
    </section>;
}
