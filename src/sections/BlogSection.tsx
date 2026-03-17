import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Section } from "../components/Section";
import { BLOG } from "../content/site";

export function BlogSection() {
	return (
		<Section id="blog" subtitle="Writing" title="Latest Posts">
			<div className="grid gap-4 sm:grid-cols-2">
				{BLOG.map((p, idx) => (
					<motion.a
						key={p.title}
						href="#contact"
						initial={{ opacity: 0, y: 14 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, margin: "-120px" }}
						transition={{
							duration: 0.5,
							delay: idx * 0.06,
							ease: [0.16, 1, 0.3, 1],
						}}
						className="card block max-w-full overflow-hidden p-5 no-underline"
					>
						<div className="flex min-w-0 items-start justify-between gap-3">
							<div className="min-w-0">
								<p className="heading-font truncate text-[18px] font-semibold text-[var(--text)]">
									{p.title}
								</p>
								<p className="mt-2 break-words text-[14px] leading-relaxed text-[var(--muted)]">
									{p.excerpt}
								</p>
								<p className="mt-4 text-[12px] text-[var(--muted)]">{p.date}</p>
							</div>
							<span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[var(--border)] bg-white/[0.02] text-[var(--accent)]">
								<ArrowUpRight size={18} />
							</span>
						</div>
					</motion.a>
				))}
			</div>
		</Section>
	);
}
