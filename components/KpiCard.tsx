export default function KpiCard({
                                    title,
                                    value,
                                }: {
    title: string;
    value: string | number;
}) {
    return (
        <div className="p-4 rounded-xl shadow bg-white border">
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
        </div>
    );
}