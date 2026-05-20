export interface PestRecord {
  pest: string;
  emoji: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high';
  description: string;
  treatments: string[];
  preventions: string[];
}

export const mockPestDatabase: PestRecord[] = [
  {
    pest: 'Fall Armyworm', emoji: '🐛', confidence: 84, severity: 'high',
    description: 'Spodoptera frugiperda larvae detected. Characteristic "window-paning" damage pattern and frass visible in leaf whorls. Active infestation stage.',
    treatments: [
      'Apply Emamectin benzoate 1.9EC at 0.4L/ha within 48 hours',
      'Spray Lambda-cyhalothrin 2.5CS in the morning or evening',
      'For organic: apply Neem-based biopesticide (Azadirachtin 0.15%)',
    ],
    preventions: [
      'Scout weekly during vegetative stage',
      'Use pheromone traps (1 per 2 acres)',
      'Plant push-pull companion crops (Desmodium + Napier grass)',
    ],
  },
  {
    pest: 'Leaf Rust (Fungal)', emoji: '🍂', confidence: 91, severity: 'medium',
    description: 'Puccinia fungal rust identified. Orange-brown pustules visible on leaf undersides. Early to mid-stage infection — spread risk is HIGH under current humidity levels.',
    treatments: [
      'Apply Mancozeb 80WP at 2.5kg/ha immediately',
      'Alternate with Propiconazole 25EC after 7 days',
      'Remove and burn heavily infected leaves',
    ],
    preventions: [
      'Use rust-resistant varieties in next season',
      'Avoid overhead irrigation',
      'Maintain 30cm row spacing for airflow',
    ],
  },
  {
    pest: 'Aphid Colony', emoji: '🦟', confidence: 78, severity: 'low',
    description: 'Aphis gossypii colony on undersides of young leaves. Current density: moderate (~150/leaf). Honeydew deposits and sooty mold beginning. Predatory ladybirds observed (positive sign).',
    treatments: [
      'Spray Imidacloprid 200SL at 0.3ml/L water',
      'Insecticidal soap solution (5ml/L) for organic option',
      'Avoid broad-spectrum insecticides to preserve natural enemies',
    ],
    preventions: [
      'Introduce Lacewing larvae for biological control',
      'Remove weeds that serve as alternate hosts',
      'Reflective mulch to repel aphids in dry season',
    ],
  },
];
