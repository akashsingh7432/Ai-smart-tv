
export interface ChannelInfo {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
}

export interface TVState {
  power: boolean;
  channel: number;
  volume: number;
  isMuted: boolean;
  isChanging: boolean;
}
