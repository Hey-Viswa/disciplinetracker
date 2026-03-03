export default function PageHeader({ title, subtitle, rightAction }) {
    return (
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
            <div>
                <h1 className="text-3xl font-bold text-[#111827] tracking-tight">{title}</h1>
                {subtitle && <p className="text-[#6B7280] text-[15px] mt-1">{subtitle}</p>}
            </div>
            {rightAction && (
                <div className="flex-shrink-0">
                    {rightAction}
                </div>
            )}
        </div>
    );
}
