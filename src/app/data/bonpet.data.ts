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
    'Bonpet ofrece protección localizada de respuesta rápida con agente líquido base acuosa sin halones, diseñado para extinguir conatos de incendio con menor daño a los equipos circundantes y fácil limpieza posterior.',
  photoLines: [
    {
      id: 'ampolla',
      tag: 'Automática · Sin mantenimiento',
      name: 'Ampolla automática 600 ml',
      activation: 'Activación térmica a 85 °C ± 5 °C',
      description:
        'Dispositivo autónomo para tableros eléctricos, cuartos técnicos, campanas y espacios cerrados. Se instala en posición horizontal, cerca del punto de riesgo. No es efectiva en espacios sin techo o abiertos.',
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
      tag: 'Automáticos · 6 L y 12 L',
      name: 'Sistemas B6 (6 L) y B12 (12 L)',
      activation: 'Activación estándar a 68 °C (bulbo rojo). La temperatura se puede modificar según las necesidades del cliente.',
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
        'Elemento manual, ligero y fácil de lanzar para fuegos incipientes en espacios pequeños o de difícil acceso. La imagen muestra, de izquierda a derecha: estuche protector, soporte de pared y granada Bonpet.',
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
    },
    {
      model: 'BFE 6 L',
      dimensions: '580 × 150 mm',
      weight: '10,2 kg',
    },
  ],
  accessoriesNote:
    'Complementos disponibles para ampollas Bonpet: rejillas metálicas de protección contra impactos y estabilizadores de vibración para instalación en vehículos, embarcaciones y maquinaria móvil.',
};
