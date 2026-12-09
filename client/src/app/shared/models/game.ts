export interface Game {
  id: number;
  name: string;
  pictureUrl: string | null;
  platform: 'PS4' | 'PS5';
  priceWithActivation: number;
  priceWithoutActivation: number;
  isAvailableWithActivation: boolean;
  isAvailableWithoutActivation: boolean;
  description: string | null;
}
