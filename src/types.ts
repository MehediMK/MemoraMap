export interface Memory {
  id: number;
  title: string;
  type: string;
  captured_on: string;
  size: string;
  location: string;
  image_url: string | null;
  is_favorite: number;
  is_archived: number;
  category: string;
}

export interface Message {
  id: number;
  sender: string;
  content: string;
  timestamp: string;
  memory_id?: number;
  image_url?: string;
}

export interface StorageData {
  used: number;
  total: number;
  breakdown: {
    photos: number;
    videos: number;
    docs: number;
    chat: number;
    misc: number;
  };
}
