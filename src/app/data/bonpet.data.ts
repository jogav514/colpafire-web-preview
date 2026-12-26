export interface BonpetProductLine {
  id: string;
  tag: string;
  name: string;
  activation: string;
  description: string;
  specs: { label: string; value: string }[];
  imageUrl?: string;
}

export const BONPET_DATA = {
  eyebrow: 'Bonpet Systems d.o.o. — Eslovenia, Unión Europea',
  title: 'BONPET',
  subtitle: 'Protección localizada que redefine la respuesta inicial.',
  badges: ['Manual o Automática', 'Base Acuosa', 'Sin Halones', 'Clases A, B, C, D y K', 'Eléctricos hasta 1.000 V'],
  intro:
    'Bonpet ofrece protección localizada de respuesta rápida con agente líquido base acuosa sin halones, diseñado para extinguir conatos de incendio en segundos sin dañar los equipos circundantes y con mínima necesidad de intervención.',
  photoLines: [
    {
      id: 'ampolla',
      tag: 'Automática · Sin mantenimiento',
      name: 'Ampolla automática 600 ml',
      activation: 'Activación térmica a 85 °C ± 5 °C (3 a 5 s)',
      description:
        'Dispositivo autónomo ideal para tableros eléctricos, cuartos técnicos, campanas y espacios cerrados.',
      imageUrl: 'assets/images/products/bonpet-ampolla.png',
      specs: [
        { label: 'Dimensiones / Peso', value: '300 × 60 mm · 1.200 g' },
        { label: 'Cobertura', value: '8 m³ / 7 m² (espacio cerrado)' },
        { label: 'Vida útil', value: '5 años · Sin mantenimiento' },
        { label: 'Garantía', value: '1 año' },
      ],
    },
    {
      id: 'sistemas-b6-b12',
      tag: 'Automáticos · Alta cobertura',
      name: 'Sistemas B6 (6 L) y B12 (12 L)',
      activation: 'Bulbo termosensible rojo 68 °C (ajustable)',
      description:
        'Descarga fija localizada para salas de maquinaria, bodegas técnicas y activos de mayor volumen.',
      imageUrl: 'assets/images/products/bonpet-sistema-b12.png',
      specs: [
        { label: 'B6 / B12', value: '12,8 kg (6 L) · 25,7 kg (12 L)' },
        { label: 'Cobertura', value: '7 m² a 3 m · Eléctricos 1.000 V a 1 m' },
        { label: 'Vida útil', value: '5 años (con inspección)' },
        { label: 'Garantía', value: '2 años' },
      ],
    },
    {
      id: 'granada',
      tag: 'Manual · Toma y lanza',
      name: 'Granada Bonpet 500 ml',
      activation: 'Activación manual inmediata desde distancia segura',
      description:
        'Solución ergonómica y ligera que cualquier persona puede emplear ante un conato de incendio inicial.',
      imageUrl: 'assets/images/products/bonpet-granada.jpg',
      specs: [
        { label: 'Dimensiones / Peso', value: '200 × 60 mm · 600 g' },
        { label: 'Operación', value: 'Manual "toma y lanza"' },
        { label: 'Vida útil', value: '5 años · Sin mantenimiento' },
        { label: 'Garantía', value: '2 años' },
      ],
    },
  ] as BonpetProductLine[],
  bfeModels: [
    {
      model: 'BFE 2 L',
      dimensions: '375 × 110 mm',
      weight: '4,0 kg',
      rating: '8A / 55B / 25F',
      life: '20 años con mantenimiento',
      warranty: '2 años',
    },
    {
      model: 'BFE 6 L',
      dimensions: '580 × 150 mm',
      weight: '10,2 kg',
      rating: '27A / 144B / 75F',
      life: '20 años con mantenimiento',
      warranty: '2 años',
    },
  ],
  accessoriesNote:
    'Complementos disponibles para ampollas Bonpet: rejillas metálicas de protección contra impactos y estabilizadores de vibración para instalación en vehículos, embarcaciones y maquinaria móvil.',
};
