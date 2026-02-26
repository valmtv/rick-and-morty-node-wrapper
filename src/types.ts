export interface ApiResponse<T> {
    info: {
        count: number;
        pages: number;
        next: string | null;
        prev: string | null;
    };
    results: T[];
}

export interface Character {
    id: number;
    name: string;
    url: string;
    // Restricti to only necesary data 
}

export interface Location {
    id: number;
    name: string;
    url: string;
}

export interface Episode {
    id: number;
    name: string;
    url: string;
    characters: string[]; // Array of character urls 
}

export interface SearchResult {
    name: string;
    type: string;
    url: string;
}
