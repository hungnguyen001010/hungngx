export interface ImageGridProps {
    images: any[];
}

export interface CelebrityCardProps {
    imageUrl: string;
    name: string;
    role: string;
}

export interface CelebrityGridProps {
    celebrities: {
        imageUrl: string;
        name: string;
        role: string;
    }[];
}
