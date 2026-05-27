import axios from 'axios';
import type { VerifyResponse } from './types';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

axios.defaults.withCredentials = true;

export const verifyFile = async (fileContent: string, sha256: string): Promise<VerifyResponse> => {
  const response = await axios.post(`${API_BASE}/verify-file`, {
    fileContent: fileContent,
    sha256Hash: sha256
  });
  return response.data;
};

export const getMovements = async (params: {
  from: string;
  to: string;
  type?: string;
  warehouse?: string;
  page?: number;
  size?: number;
}): Promise<any> => {
  const response = await axios.get(`${API_BASE}/movements`, { params });
  return response.data;
};

export const computeSHA256 = async (file: File): Promise<string> => {
  const buffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

export const readFileAsText = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      resolve(e.target?.result as string);
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};

export const readFileAsJSON = async (file: File): Promise<any> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        resolve(json);
      } catch (error) {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};
