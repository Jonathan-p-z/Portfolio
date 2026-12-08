import { GITHUB_URL } from './links';

export type ProjectId = 'disquisitio' | 'blackhole' | 'recon_rs' | 'orbis' | 'ashby' | 'bastion';

export type Project = {
  id: ProjectId;
  address: string;
  // Optional: without a repo the row is not rendered as a link
  repo?: string;
};

// Description and tags live in messages/*.json under projects.items.<id>
export const projects: Project[] = [
  { id: 'disquisitio', address: '0x00401000' },
  { id: 'blackhole', address: '0x00401240', repo: `${GITHUB_URL}/BlackHole` },
  { id: 'recon_rs', address: '0x00401518', repo: `${GITHUB_URL}/Recon-rs` },
  { id: 'orbis', address: '0x004017a0', repo: `${GITHUB_URL}/Orbis` },
  { id: 'ashby', address: '0x00401a30', repo: `${GITHUB_URL}/Ashby` },
  { id: 'bastion', address: '0x00401c88', repo: `${GITHUB_URL}/Bastion` },
];
