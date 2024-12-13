export default function AvatarDefault({ name, size }: { name: string, size: string }) {
    return (
        <div className="flex-center" style={{
            width: size,
            height: size,
            borderRadius: '22.73px',
            backgroundColor: 'yellow',
            color: 'white',
            font: '18px'
        }}>
            {name?.substring(0, 1).toUpperCase() || 'A'}
        </div>
    )
}