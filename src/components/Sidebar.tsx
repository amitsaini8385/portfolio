import { NAV, SITE, SOCIAL } from "../content/site";
import { SocialLinks } from "./SocialLinks";

export function Sidebar({
	activeId,
	onNavigate,
}: {
	activeId?: string;
	onNavigate?: () => void;
}) {
	return (
		<aside className="glass-panel neon-ring sticky top-6 hidden h-[calc(100dvh-3rem)] w-[280px] shrink-0 flex-col rounded-2xl p-5 lg:flex">
			<div className="flex items-center gap-3">
				<img
					src="/profile-placeholder.svg"
					alt=""
					className="h-14 w-14 rounded-xl border border-[var(--border)] bg-[var(--panel)] object-cover"
				/>
				<div>
					<p className="heading-font text-[15px] font-semibold text-[var(--text)] tracking-[0.5px]">
						<span className="text-[var(--accent)]">{SITE.accentName}</span>
					</p>
					<p className="mt-0.5 text-[13px] text-[var(--muted)]">{SITE.role}</p>
				</div>
			</div>

			<nav className="mt-5 flex-1 overflow-auto pr-1">
				<ul className="m-0 list-none space-y-1 p-0">
					{NAV.map((it) => {
						const active = it.id === activeId;
						return (
							<li key={it.id}>
								<a
									href={`#${it.id}`}
									onClick={() => onNavigate?.()}
									className={[
										"group flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold transition",
										active
											? "bg-[rgba(255,1,79,0.14)] text-[var(--text)] border border-[rgba(255,1,79,0.20)]"
											: "text-[var(--muted)] hover:text-[var(--text)] hover:bg-white/[0.04] border border-transparent",
									].join(" ")}
								>
									<span>{it.label}</span>
									<span
										className={[
											"h-1.5 w-1.5 rounded-full transition",
											active
												? "bg-[var(--accent)] shadow-[0_0_0_6px_rgba(255,1,79,0.10)]"
												: "bg-white/15 group-hover:bg-[var(--accent-2)]",
										].join(" ")}
										aria-hidden
									/>
								</a>
							</li>
						);
					})}
				</ul>
			</nav>

			<div className="mt-4">
				<SocialLinks items={SOCIAL} size="sm" />
				<p className="mt-4 text-[12px] text-[var(--muted)]">{SITE.location}</p>
			</div>
		</aside>
	);
}
