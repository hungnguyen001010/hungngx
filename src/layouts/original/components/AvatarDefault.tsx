export default function AvatarDefault({ name, size }: { name: string, size: string }) {
    function getUserColor(name: string) {
        let hash = 0;
        for (let i = 0; i < name.length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        return `hsl(${hash % 360}, 70%, 60%)`;
    }

    return (
        <div className="flex-center" style={{
            width: size,
            height: size,
            borderRadius: '22.73px',
            backgroundColor: getUserColor(name),
            color: 'white',
            fontSize: '18px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontWeight: 'bold'
        }}>
            {name?.substring(0, 1).toUpperCase() || 'A'}
        </div>
    );
}