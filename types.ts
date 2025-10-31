export type GameState = 'START' | 'PLAYING' | 'LOADING' | 'GAME_OVER';

export interface Scene {
  narrative: string;
  image: string; // base64 image data
  choices: string[];
}
