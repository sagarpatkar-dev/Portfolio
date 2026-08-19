import Label from "./Label";

const projects = [["F", "Football Academy Management System", "Next.js · PostgreSQL · Tailwind CSS"], ["AI", "AI Project Management Assistant", "OpenAI · Node.js · Vector DB"], ["₹", "Personal Finance Dashboard", "Next.js · Charts · PostgreSQL"]];
const skills = ["React / Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "REST APIs"];

export default function Project() {
    return <section id="projects" className="py-16 md:py-24">
        <div className="mx-auto w-[min(1380px,calc(100%-40px))] md:w-[min(1380px,calc(100%-72px))]"><Label>Featured
            projects</Label>
            <div className="mt-5 grid gap-[18px] md:grid-cols-[1.15fr_.85fr]">
                <article
                    className="rounded-[18px] border border-violet-400/40 bg-gradient-to-br from-[#111326] to-[#090a15] p-6 md:p-8">
                    <h2 className="text-[34px] leading-[1.1] font-extrabold tracking-[-.05em] md:text-[40px]">Products
                        I&apos;ve<br/>built with care.</h2><p className="mt-4 max-w-[470px] text-slate-300">Side
                    projects and product experiments that showcase how I think—from first interaction to reliable
                    delivery.</p>{projects.map(([icon, title, stack]) => <div key={title}
                                                                              className="mt-3 flex items-center gap-3 rounded-xl border border-slate-700/60 bg-[#0e101e] p-4">
                    <span
                        className="grid size-10 place-items-center rounded-lg bg-lime-300/10 font-extrabold text-lime-300">{icon}</span>
                    <div><b className="text-[13px]">{title}</b><small className="block text-slate-400">{stack}</small>
                    </div>
                </div>)}</article>
                <aside id="about"
                       className="rounded-[18px] border border-violet-400/40 bg-gradient-to-br from-[#111326] to-[#090a15] p-6 md:p-8">
                    <Label>About me</Label><h2
                    className="mt-4 text-[34px] leading-[1.1] font-extrabold tracking-[-.05em] md:text-[40px]">I love
                    turning ideas into <span
                        className="bg-gradient-to-r from-sky-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">real products.</span>
                </h2><p className="mt-4 text-slate-300">I&apos;m a frontend engineer who enjoys building scalable web
                    applications and solving complex problems. I care about the small details because they add up to
                    better products.</p>
                    <div className="mt-7 grid gap-2 sm:grid-cols-2">{skills.map(skill => <div key={skill}
                                                                                              className="rounded-lg border border-slate-700/60 bg-[#111220] p-3 text-xs after:mt-2 after:block after:h-[3px] after:bg-gradient-to-r after:from-sky-400 after:to-violet-400">{skill}</div>)}</div>
                </aside>
            </div>
        </div>
    </section>;
}
