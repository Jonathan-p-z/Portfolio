export type SkillGroupId = 'write' | 'ctf' | 'infra';

export type SkillItem = string | { key: 'cppBasics' };

export type SkillGroup = { id: SkillGroupId; items: SkillItem[] };

export const skillGroups: SkillGroup[] = [
  { id: 'write', items: ['Rust', 'Go', 'Python', { key: 'cppBasics' }, 'Dart', 'React'] },
  {
    id: 'ctf',
    items: ['Exegol', 'Ghidra', 'gdb + pwndbg', 'YARA', 'Burp Suite', 'Wireshark', 'nmap', 'hashcat'],
  },
  { id: 'infra', items: ['Docker', 'Proxmox', 'PostgreSQL', 'GitHub Actions', 'nftables'] },
];
