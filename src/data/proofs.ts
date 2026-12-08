export type ProofId = 'fuzzing' | 'contributions' | 'rust' | 'ppo';

export type Proof = { id: ProofId; value: string };

// The sentence under each number lives in messages/*.json under proofs.items.<id>
export const proofs: Proof[] = [
  { id: 'fuzzing', value: '~168M' },
  { id: 'contributions', value: '~700' },
  { id: 'rust', value: '5' },
  { id: 'ppo', value: '400M' },
];
