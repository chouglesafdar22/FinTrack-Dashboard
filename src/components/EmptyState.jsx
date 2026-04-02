export default function EmptyState() {
    return (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
            <h3 className="text-lg font-semibold text-slate-700">No transactions found</h3>
            <p className="mt-2 text-sm text-slate-500">
                Try changing search, filter, or sorting options.
            </p>
        </div>
    );
}