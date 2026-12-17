/**
 * demoRegistry.js — Registre central des démos HMI
 *
 * Pour ajouter une démo :
 *  1. Ajouter une entrée ici
 *  2. Créer le composant dans src/demos/
 *  3. L'importer dans App.jsx (route)
 */

export const DEMOS = [
  {
    id: 'cnc',
    title: 'CNC Router',
    description: 'Gantry 3 axes, spindle, convoyeurs entrée/sortie, extraction poussière',
    icon: 'cnc',
    status: 'live',
    tags: ['Moteur', 'Convoyeur', 'Extraction', 'WebSocket'],
  },
  {
    id: '3d-printer',
    title: 'Imprimante 3D',
    description: 'Extrudeur, lit chauffant, axes XYZ, ventilateur de refroidissement',
    icon: 'printer',
    status: 'coming',
    tags: ['Thermique', 'Axes', 'Extrudeur'],
  },
  {
    id: 'saw-feeder',
    title: 'Scie Radiale + Feeder',
    description: 'Lame rotative animée, feeder automatique, convoyeurs entrée/sortie',
    icon: 'saw',
    status: 'live',
    tags: ['Lame', 'Feeder', 'Convoyeur', 'WebSocket'],
  },
  {
    id: 'conveyor',
    title: 'Convoyeur',
    description: 'Bande transporteuse, moteur, détection de charge, encodeur vitesse',
    icon: 'conveyor',
    status: 'coming',
    tags: ['Bande', 'Moteur', 'Capteur'],
  },
  {
    id: 'conveyor-line',
    title: 'Ligne de Convoyeurs',
    description: 'Multi-segments, aiguillages, tri automatique, synchronisation',
    icon: 'line',
    status: 'coming',
    tags: ['Multi-segment', 'Aiguillage', 'Tri'],
  },
]
