export interface Obstacle {
  id: string;
  titre: string;
  description?: string;
  latitude?: number;
  longitude?: number;
  createdAt: string; // ISO
}

export interface Contact {
  id: string;
  nom: string;
  role?: string;
  telephone?: string;
}
