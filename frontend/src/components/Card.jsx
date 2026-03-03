export default function Card({ children, className = '' }) {
    return (
        <div className={`bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-6 ${className}`}>
            {children}
        </div>
    );
}
