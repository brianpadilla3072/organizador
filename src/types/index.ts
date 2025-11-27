// Tipos principales de la aplicación

export interface ServiceEvent {
  id: string;
  service: string;
  date: string;
  person: string;
  description?: string;
  createdAt?: any;
  updatedBy?: string;
}

export interface Personnel {
  id: string;
  name: string;
  createdAt?: any;
  createdBy?: string;
  isDefault?: boolean;
}

export interface ServiceName {
  id: string;
  name: string;
  createdAt?: any;
  createdBy?: string;
  isDefault?: boolean;
}

export interface FirebaseConfig {
  apiKey?: string;
  authDomain?: string;
  projectId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
  measurementId?: string;
}

export interface CollectionPaths {
  services: string;
  personnel: string;
  serviceNames: string;
}

export interface SecurityContextType {
  isAuthorized: boolean;
  requestAccess: (callback: () => void) => void;
  logout: () => void;
}

export interface FirebaseContextType {
  db: any;
  userId: string | null;
  collectionPaths: CollectionPaths | null;
  isLoading: boolean;
}

export interface GroupedEvents {
  [date: string]: ServiceEvent[];
}
