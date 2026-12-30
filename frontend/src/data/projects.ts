export interface Project { title: string; network?: string; character?: string; si?: string; note?: string; videoId?: string }
export const teledramas: Project[] = [
  { title: 'Master Sir', network: 'Hiru TV', character: 'Sadeera', si: 'සදීර' },
  { title: 'Adare Geethayak', network: 'Monara TV', character: 'Janith', si: 'ජනිත්' },
  { title: 'Prarthana', network: 'TV Derana', character: 'Madawa', si: 'මාදව' },
  { title: 'Nikini Kusum', network: 'TV Derana' },
  { title: 'Meesha', network: 'ITN' },
  { title: 'Lalai Lilai Lai', network: 'Swarnavahini' },
];
export const films: Project[] = [
  { title: 'Suriya Sulaga', character: 'Eranga' },
  { title: 'Neera', note: 'Directed by Wasawa Baduge' },
  { title: 'Raani' },
  { title: 'Colombo Satellite' },
];
export const musicVideos: Project[] = [{ title: 'Me Daase', si: 'මේ දෑසේ', note: 'Song by Udara Sampath' }];
export const announced = [
  'A project associated with Director Prageeth De Silva',
  'A project associated with Director Nalaka Withanage',
  'An upcoming ITN project featuring Sangeeth Satharasinghe',
];
