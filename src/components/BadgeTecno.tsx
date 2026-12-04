const Badge = ({ label, className }: { label: string; className: string }) => {
    return (
        <span
            className={`inline-block font-semibold text-[12px] py-1 px-2.5 rounded-lg ${className}`}>
            {label}
        </span>
    )
}

type Props = {
    type: string
}

const BadgeTecno = ({ type }: Props) => {
    switch (type) {
        case 'React':
            return <Badge className="text-black bg-yellow-400" label="React" />
        case 'TypeScript':
            return <Badge className="text-white bg-blue-600" label="TypeScript" />
        case 'Tailwind CSS':
            return <Badge className="text-white bg-blue-900" label="Tailwind CSS" />
        case 'Django':
            return <Badge className="text-white bg-gradient-to-r from-green-800 to-green-950" label="Django" />
        case 'Python':
            return <Badge className="text-white bg-gradient-to-r from-sky-700 to-slate-900" label="Python" />
        case 'Node':
            return <Badge className="text-black bg-emerald-400" label="Node.js" />
        case 'Express':
            return <Badge className="text-white bg-slate-800 border border-slate-700" label="Express" />
        case 'Prisma':
            return <Badge className="text-white bg-indigo-900" label="Prisma" />
        case 'PostgreSQL':
            return <Badge className="text-white bg-sky-800" label="PostgreSQL" />
        case 'MySQL':
            return <Badge className="text-white bg-cyan-800" label="MySQL" />
        case 'Wordpress':
            return <Badge className="text-white bg-gradient-to-r from-sky-700 to-slate-900" label="WordPress" />
        default:
            return <Badge className="text-white bg-slate-900" label={type} />
    }
}

export default BadgeTecno
