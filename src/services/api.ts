import { Population } from '../types';
import { MOCK_ORDERS } from './mockData';

const getApiBaseUrl = (): string => {
  if (import.meta.env.DEV) {
    return import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
  }
  const url = import.meta.env.VITE_API_URL;
  console.log('📊 Environment variables:', {
    VITE_API_URL: import.meta.env.VITE_API_URL,
    VITE_MEDIA_URL: import.meta.env.VITE_MEDIA_URL,
    MODE: import.meta.env.MODE,
    BASE_URL: import.meta.env.BASE_URL,
    DEV: import.meta.env.DEV,
    PROD: import.meta.env.PROD
  });
  return import.meta.env.VITE_API_URL || '';
};

const getMediaUrl = (): string => {
  if (import.meta.env.DEV) {
    return import.meta.env.VITE_MEDIA_URL || 'http://localhost:8000/media';
  }
  return import.meta.env.VITE_MEDIA_URL || '';
};

export const API_BASE_URL = getApiBaseUrl();
export const MEDIA_BASE_URL = getMediaUrl();

console.log('API_BASE_URL:', API_BASE_URL);
console.log('MEDIA_BASE_URL:', MEDIA_BASE_URL);

class ApiService {
  private async request<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    console.log(`🚀 API Request: ${url}`, options);
    
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        credentials: 'include',
      });

      console.log(`📡 API Response Status: ${response.status} ${response.statusText}`);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error(`❌ API Error ${response.status}:`, errorText);
        throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
      }

      // Для пустых ответов
      if (response.status === 204) {
        console.log('📭 API Empty Response (204)');
        return {} as T;
      }

      const data = await response.json();
      console.log('✅ API Success:', data);
      return data;
    } catch (error) {
      console.error('🔥 API request failed:', error);
      throw error;
    }
  }

async getPopulations(): Promise<Population[]> {
  try {
    console.log('🔄 Fetching populations from API...');
    console.log('API URL:', `${API_BASE_URL}/orders/`);
    
    const data = await this.request<Population[]>('/orders/');
    
    console.log('🎉 API Response:', data);
    
    // Преобразуем пути к изображениям
    const transformedData = data.map(population => ({
      ...population,
      image: this.fixImageUrl(population.image),
    }));
    
    console.log('✅ Transformed data:', transformedData);
    return transformedData;
  } catch (error) {
    console.error('❌ API Error Details:', error);
    // Временно выбрасываем ошибку вместо возврата mock данных
    throw error;
    // Или показываем пустой массив:
    // return [];
  }
}

  async getPopulationById(id: number): Promise<Population> {
    try {
      const data = await this.request<Population>(`/orders/${id}/`);
      return {
        ...data,
        image: this.fixImageUrl(data.image),
      };
    } catch (error) {
      console.warn('Using mock data due to API error:', error);
      const mockPopulation = MOCK_ORDERS.find((p: Population) => p.id === id) || MOCK_ORDERS[0];
      return mockPopulation;
    }
  }

  async searchPopulations(title: string): Promise<Population[]> {
    try {
      const data = await this.request<Population[]>(`/orders/?title=${encodeURIComponent(title)}`);
      return data.map(population => ({
        ...population,
        image: this.fixImageUrl(population.image),
      }));
    } catch (error) {
      console.warn('Using mock data due to API error:', error);
      return MOCK_ORDERS.filter((population: Population) => 
        population.title.toLowerCase().includes(title.toLowerCase())
      );
    }
  }

  private fixImageUrl(imagePath: string | null): string {
    if (!imagePath) return '/default-image.jpg';
    
    // Если путь уже полный URL
    if (imagePath.startsWith('http')) {
      return imagePath;
    }
    
    // Если путь начинается с /media/, добавим базовый URL
    if (imagePath.startsWith('/media/')) {
      return `${MEDIA_BASE_URL}${imagePath.substring(6)}`;
    }
    
    // Если путь относительный
    if (imagePath.startsWith('media/')) {
      return `${MEDIA_BASE_URL}/${imagePath}`;
    }
    
    // Дефолтное изображение
    return '/default-image.jpg';
  }

  async uploadOrderImage(orderId: number, imageFile: File): Promise<{image_url: string}> {
    const formData = new FormData();
    formData.append('image', imageFile);
    
    return this.request(`/orders/${orderId}/upload_image/`, {
      method: 'POST',
      body: formData,
    });
  }
}

export const apiService = new ApiService();