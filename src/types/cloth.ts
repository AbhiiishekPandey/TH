export interface ClothStock {
    id: string;
    color: string;
    design: string;
    quality: string;
    clothType: 'Shirt' | 'Pant' | 'Blazer' | 'Other';
    quantity: number;
    createdAt: any; // Firestore Timestamp
    updatedAt: any;
}

export type ClothType = ClothStock['clothType'];
