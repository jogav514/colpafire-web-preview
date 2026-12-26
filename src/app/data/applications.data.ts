import { IconName } from '../shared/components/icon/icon.component';

export interface ApplicationSector {
  title: string;
  icon: IconName;
  brands: 'F-500 EA + Bonpet' | 'F-500 EA' | 'Bonpet';
}

export const APPLICATION_SECTORS: ApplicationSector[] = [
  { title: 'Industria, manufactura y logística', icon: 'factory', brands: 'F-500 EA + Bonpet' },
  { title: 'Energía, BESS y movilidad eléctrica', icon: 'zap', brands: 'F-500 EA + Bonpet' },
  { title: 'Minería, petróleo, gas y petroquímica', icon: 'flame', brands: 'F-500 EA + Bonpet' },
  { title: 'Transporte, aviación y sector marítimo-portuario', icon: 'shield', brands: 'F-500 EA + Bonpet' },
  { title: 'Ambiente, residuos y descontaminación operativa', icon: 'leaf', brands: 'F-500 EA' },
  { title: 'Infraestructura crítica y servicios esenciales', icon: 'building', brands: 'F-500 EA + Bonpet' },
  { title: 'Cocinas y servicios de alimentos', icon: 'flame', brands: 'Bonpet' },
  { title: 'Oficinas, comercio, hoteles y hogares', icon: 'building', brands: 'Bonpet' },
  { title: 'Cuartos técnicos, tableros y salas de equipos', icon: 'zap', brands: 'Bonpet' },
  { title: 'Maquinaria, talleres e industria ligera', icon: 'wrench', brands: 'F-500 EA + Bonpet' },
  { title: 'Vehículos, embarcaciones y equipos móviles', icon: 'shield', brands: 'F-500 EA + Bonpet' },
  { title: 'Infraestructura auxiliar y espacios cerrados de riesgo localizado', icon: 'check-circle', brands: 'Bonpet' },
];
