import Label from "./Label";

const services = [["Product interfaces", "Clear, confident experiences for complicated workflows."], ["Frontend systems", "Reusable components and foundations that scale."], ["Performance & polish", "Responsive details that make a product feel finished."]];

export default function Intro() {
    return <section className="bg-[#10111f] py-16 md:py-24">
        <div
            className="mx-auto grid w-[min(1380px,calc(100%-40px))] gap-4 md:w-[min(1380px,calc(100%-72px))] md:grid-cols-[.8fr_1.2fr] md:gap-20">
            <div><Label>What I do</Label><h2
                className="mt-3 text-[35px] leading-[1.13] font-extrabold tracking-[-.06em] md:text-[49px]">Making
                complex software <span
                    className="bg-gradient-to-r from-sky-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">feel simple.</span>
            </h2></div>
            <div><p className="text-[15px] text-slate-300 md:text-[17px]">I partner with teams to design and build web
                products that are fast, intuitive, and built to last. My work sits at the intersection of frontend
                architecture, thoughtful interaction design, and the practical needs of real users.</p>
                <div className="mt-7 grid gap-3 sm:grid-cols-3">{services.map(([title, copy]) => <article key={title}
                                                                                                          className="rounded-xl border border-slate-700/70 bg-[#161726] p-4">
                    <b className="block text-sm">{title}</b><p className="mt-1 text-xs text-slate-400">{copy}</p>
                </article>)}</div>
            </div>
        </div>
    </section>;
}
