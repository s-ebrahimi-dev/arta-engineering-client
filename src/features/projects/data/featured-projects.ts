import type { ConceptProject } from '../types'

export const featuredProjects: ConceptProject[] = [
  {
    slug: 'industrial-water-system',

    titleKey: 'featuredProjects.items.waterPumping.title',
    industryKey: 'industries.items.waterWastewater.title',
    cardDescriptionKey:
      'featuredProjects.items.waterPumping.cardDescription',

    overviewKey:
      'featuredProjects.items.waterPumping.overview',

    scopeKey:
      'featuredProjects.items.waterPumping.scope',

    challengesKey:
      'featuredProjects.items.waterPumping.challenges',

    solutionKey:
      'featuredProjects.items.waterPumping.solution',

    coverImage:
      '/images/projects/industrial-water-system.webp',

    coverAltKey:
      'featuredProjects.items.waterPumping.coverAlt',

    gallery: [
      {
        src: '/images/projects/industrial-water-system.webp',
        altKey:
          'featuredProjects.items.waterPumping.gallery.main',
      },
      {
        src: '/images/projects/industrial-water-system-detail.jpg',
        altKey:
          'featuredProjects.items.waterPumping.gallery.detail',
      },
    ],

    equipmentKeys: [
      'featuredProjects.items.waterPumping.equipment.centrifugalPumps',
      'featuredProjects.items.waterPumping.equipment.electricMotors',
      'featuredProjects.items.waterPumping.equipment.isolationValves',
      'featuredProjects.items.waterPumping.equipment.flowMeters',
      'featuredProjects.items.waterPumping.equipment.pressureTransmitters',
    ],

    relatedServiceKeys: [
      'servicesList.equipmentSupply',
      'servicesList.instrumentation',
      'servicesList.engineering',
    ],
  },

  {
    slug: 'flow-control-equipment-supply',

    titleKey: 'featuredProjects.items.flowControl.title',
    industryKey: 'industries.items.oilGas.title',
    cardDescriptionKey:
      'featuredProjects.items.flowControl.cardDescription',

    overviewKey:
      'featuredProjects.items.flowControl.overview',

    scopeKey:
      'featuredProjects.items.flowControl.scope',

    challengesKey:
      'featuredProjects.items.flowControl.challenges',

    solutionKey:
      'featuredProjects.items.flowControl.solution',

    coverImage:
      '/images/projects/flow-control-equipment.jpg',

    coverAltKey:
      'featuredProjects.items.flowControl.coverAlt',

    gallery: [
      {
        src: '/images/projects/flow-control-equipment.jpg',
        altKey:
          'featuredProjects.items.flowControl.gallery.main',
      },
      {
        src: '/images/projects/flow-control-equipment-detail.jpg',
        altKey:
          'featuredProjects.items.flowControl.gallery.detail',
      },
    ],

    equipmentKeys: [
      'featuredProjects.items.flowControl.equipment.controlValves',
      'featuredProjects.items.flowControl.equipment.gateValves',
      'featuredProjects.items.flowControl.equipment.actuators',
      'featuredProjects.items.flowControl.equipment.pressureInstruments',
    ],

    relatedServiceKeys: [
      'servicesList.equipmentSupply',
      'servicesList.procurement',
      'servicesList.engineering',
    ],
  },

  {
    slug: 'industrial-instrumentation-package',

    titleKey: 'featuredProjects.items.instrumentation.title',
    industryKey: 'industries.items.petrochemical.title',
    cardDescriptionKey:
      'featuredProjects.items.instrumentation.cardDescription',

    overviewKey:
      'featuredProjects.items.instrumentation.overview',

    scopeKey:
      'featuredProjects.items.instrumentation.scope',

    challengesKey:
      'featuredProjects.items.instrumentation.challenges',

    solutionKey:
      'featuredProjects.items.instrumentation.solution',

    coverImage:
      '/images/projects/industrial-instrumentation.jpg',

    coverAltKey:
      'featuredProjects.items.instrumentation.coverAlt',

    gallery: [
      {
        src: '/images/projects/industrial-instrumentation.jpg',
        altKey:
          'featuredProjects.items.instrumentation.gallery.main',
      },
      {
        src: '/images/projects/industrial-instrumentation-detail.webp',
        altKey:
          'featuredProjects.items.instrumentation.gallery.detail',
      },
    ],

    equipmentKeys: [
      'featuredProjects.items.instrumentation.equipment.pressureTransmitters',
      'featuredProjects.items.instrumentation.equipment.temperatureSensors',
      'featuredProjects.items.instrumentation.equipment.flowMeters',
      'featuredProjects.items.instrumentation.equipment.signalAccessories',
    ],

    relatedServiceKeys: [
      'servicesList.instrumentation',
      'servicesList.engineering',
      'servicesList.projectSupport',
    ],
  },
]