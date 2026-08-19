import Label from "./Label";

export default function Hero() {
    return <header id="top"
                   className="overflow-hidden bg-[radial-gradient(circle_at_77%_39%,#30208e_0,transparent_23%),radial-gradient(circle_at_75%_55%,#0d3673_0,transparent_27%),#070711] pb-10 md:min-h-[770px]">
        <div
            className="mx-auto grid w-[min(1380px,calc(100%-40px))] grid-cols-1 gap-7 pt-8 md:w-[min(1380px,calc(100%-72px))] md:grid-cols-[minmax(0,1fr)_440px] md:gap-[72px] md:pt-[92px]">
            <div><Label>Frontend engineer</Label><h1
                className="mt-5 max-w-[700px] text-[44px] leading-[1.08] font-extrabold tracking-[-.064em] md:text-[clamp(44px,4.35vw,68px)]">I
                build digital products <span
                    className="bg-gradient-to-r from-sky-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">that feel as good as they work.</span>
            </h1><p className="mt-5 max-w-[560px] text-[15px] text-slate-300 md:text-base">I turn complex ideas into
                thoughtful, scalable web experiences—with sharp interfaces, clean code, and a focus on the people using
                them.</p>
                <div className="my-6 flex gap-3">{["⚛", "N", "TS", "〰", "JS"].map(x => <span key={x}
                                                                                             className="grid size-11 place-items-center rounded-xl border border-slate-700/60 bg-slate-900 font-extrabold text-sky-300">{x}</span>)}</div>
                <div
                    className="flex flex-col items-start gap-3 text-[13px] font-bold sm:flex-row sm:items-center sm:gap-6">
                    <a href="#work"
                       className="rounded-lg bg-gradient-to-br from-violet-600 to-violet-400 px-4 py-2.5 shadow-lg shadow-violet-600/25">Explore
                        my work →</a><a href="#contact" className="text-slate-200">Download résumé ↓</a></div>
            </div>
            <div className="relative h-[350px] md:h-[500px]">
                <div
                    className="absolute right-[-10px] top-0 size-[300px] rounded-full bg-[radial-gradient(circle_at_38%_27%,#9b6dff_0_6%,#4d2fb1_32%,#1552de_69%,#12186a_100%)] md:right-1 md:size-[400px]"/>
                <div
                    className="absolute right-10 top-[93px] grid h-[220px] w-[180px] place-items-center rounded-[48%_48%_25%_25%] border border-violet-300/70 bg-gradient-to-br from-slate-700 to-[#070711] text-[88px] font-extrabold md:right-[76px] md:top-[176px] md:h-[285px] md:w-[235px] md:text-[115px]">S
                </div>
                <div
                    className="absolute bottom-0 right-0 flex w-full justify-between rounded-2xl border border-violet-400/60 bg-[#0b0d1de8] px-5 py-4 text-[9px] md:right-[30px] md:w-[345px]">
                    <div><b className="block text-xl">6+</b>Years experience</div>
                    <div><b className="block text-xl">3</b>Industries</div>
                    <div><b className="block text-xl">10+</b>Major projects</div>
                </div>
            </div>
        </div>
    </header>;
}
