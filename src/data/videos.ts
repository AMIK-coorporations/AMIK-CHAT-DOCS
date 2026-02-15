export interface Video {
    id: string;
    title: string;
    thumbnail: string;
    duration: string;
    url: string;
}

export const videos: Video[] = [
    {
        id: '1',
        title: 'اکاؤنٹ کیسے بنائیں',
        thumbnail: 'https://placehold.co/600x400/1e293b/22d3ee?text=Account+Setup',
        duration: '3:45',
        url: '#'
    },
    {
        id: '2',
        title: 'پیغام بھیجنے کا طریقہ',
        thumbnail: 'https://placehold.co/600x400/1e293b/22d3ee?text=Messaging',
        duration: '2:15',
        url: '#'
    },
    {
        id: '3',
        title: 'میڈیا شیئرنگ',
        thumbnail: 'https://placehold.co/600x400/1e293b/22d3ee?text=Media+Sharing',
        duration: '4:30',
        url: '#'
    }
];
