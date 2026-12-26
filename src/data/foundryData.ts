export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  iconName:
    | "Truck"
    | "Magnet"
    | "Filter"
    | "Thermometer"
    | "RefreshCw"
    | "Wind"
    | "Flame"
    | "FlaskConical";
}

export interface LabParameter {
  parameter: string;
  purpose: string;
  operationalImpact: string;
}

export interface SolutionItem {
  id: string;
  title: string;
  summary: string;
  details: string[];
  photoLabel: string;
  photoFile: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Collection",
    description:
      "We take in spent green sand and keep it segregated from other foundry waste streams.",
    iconName: "Truck",
  },
  {
    step: "02",
    title: "Magnetic Separation",
    description:
      "High-intensity magnets pull out metal spills, shot, and tramp iron pieces before sizing.",
    iconName: "Magnet",
  },
  {
    step: "03",
    title: "Crushing & Screening",
    description:
      "Sand lumps are broken down, and core butts and oversize material are screened out.",
    iconName: "Filter",
  },
  {
    step: "04",
    title: "Controlled Drying",
    description:
      "Removing moisture makes the dead clay coating brittle and easier to strip from the grain.",
    iconName: "Thermometer",
  },
  {
    step: "05",
    title: "Mechanical Scrubbing",
    description:
      "Grains rub against each other under controlled attrition to loosen dead clay and carbon.",
    iconName: "RefreshCw",
  },
  {
    step: "06",
    title: "De-dusting & Grading",
    description:
      "Air classification carries away fines and ash while sorting the silica sand by grain size.",
    iconName: "Wind",
  },
  {
    step: "07",
    title: "Thermal Treatment (Where Needed)",
    description:
      "Controlled heat burns off remaining carbon and core binders, followed by sand cooling.",
    iconName: "Flame",
  },
  {
    step: "08",
    title: "Lab Testing & Dispatch",
    description:
      "Every batch is verified in the sand laboratory before returning to your moulding line.",
    iconName: "FlaskConical",
  },
];

export const labParameters: LabParameter[] = [
  {
    parameter: "AFS Grain Fineness Number",
    purpose: "Whether the grain size distribution suits your castings",
    operationalImpact: "Controls surface finish, permeability, and metal penetration resistance.",
  },
  {
    parameter: "Active Clay (Methylene Blue)",
    purpose: "How much working bentonite remains in the sand",
    operationalImpact: "Determines green compression strength and fresh bentonite dosing.",
  },
  {
    parameter: "Total Clay",
    purpose: "Clay and fines still present in the reclaimed sand",
    operationalImpact: "Tracks dead-clay removal efficiency and prevents excessive water demand.",
  },
  {
    parameter: "Loss on Ignition (LOI)",
    purpose: "Carbon and other burnable matter remaining",
    operationalImpact: "Helps avoid gas defects, pinholes, and resin binder interference.",
  },
  {
    parameter: "Moisture",
    purpose: "Whether the sand is dry enough to store and handle",
    operationalImpact: "Prevents caking in silos and ensures accurate muller batching.",
  },
  {
    parameter: "pH & Acid Demand Value (ADV)",
    purpose: "Suitability for resin-bonded core making",
    operationalImpact: "Ensures predictable curing times when reclaimed sand is used in core boxes.",
  },
];

export const solutions: SolutionItem[] = [
  {
    id: "green-sand-reclamation",
    title: "Green Sand Reclamation",
    summary:
      "Dedicated mechanical and thermal-assisted reclamation to strip dead bentonite, coal dust residue, and fines from spent green sand.",
    details: [
      "Preserves underlying silica grain structure for repeated moulding cycles",
      "Reduces dependency on freshly mined silica sand procurement",
      "Batch-verified against AFS, clay, LOI, and moisture targets",
    ],
    photoLabel: "Green sand reclamation line and scrubbing unit",
    photoFile: "images/reclamation-line.jpg",
  },
  {
    id: "foundry-waste-processing",
    title: "Foundry Waste Processing",
    summary:
      "Structured handling and recovery of spent moulding sand, lump knock-out sand, and metallic tramp separation.",
    details: [
      "Segregated intake to avoid cross-contamination with slag or non-sand debris",
      "Magnetic recovery of metallic spills and shot",
      "Lower spent-sand hauling, storage, and landfill disposal burden",
    ],
    photoLabel: "Spent foundry sand intake and magnetic separation",
    photoFile: "images/waste-processing.jpg",
  },
  {
    id: "sand-quality-testing",
    title: "Sand Quality Testing",
    summary:
      "In-house laboratory verification on every reclaimed lot before dispatch, plus pre-commitment sample trial reports.",
    details: [
      "AFS grain fineness, active clay (MB), total clay, LOI, moisture, pH & ADV",
      "Sample trial evaluation so your sand lab can validate results first",
      "Lot-wise test documentation delivered with returned sand",
    ],
    photoLabel: "Foundry sand testing laboratory equipment",
    photoFile: "images/sand-lab.jpg",
  },
  {
    id: "reclamation-plant-solutions",
    title: "Reclamation Plant Solutions",
    summary:
      "Flexible engagement models—from off-site job-work reclamation and tested sand supply to in-house plant guidance.",
    details: [
      "Job-work reclamation: we process your spent sand and return it",
      "Reclaimed sand supply: tested sand delivered in [bags or bulk]",
      "Plant guidance: technical support for setting up on-site reclamation",
    ],
    photoLabel: "Reclaimed silica sand ready for dispatch",
    photoFile: "images/reclaimed-dispatch.jpg",
  },
];

export const businessModels = [
  {
    title: "Sample Trial",
    description:
      "Send us a representative sample of your spent green sand and review the full lab test report before committing.",
  },
  {
    title: "Job-Work Reclamation",
    description:
      "We collect or receive your spent sand, process it through our reclamation line, test each lot, and return it to your foundry.",
  },
  {
    title: "Reclaimed Sand Supply",
    description:
      "Consistent, lab-checked reclaimed silica sand supplied in [bags or bulk] to supplement your moulding or core shop.",
  },
  {
    title: "Plant Guidance",
    description:
      "Practical engineering guidance for foundries planning to set up or upgrade green sand reclamation inside their own plant.",
  },
];

export const industriesServed = [
  {
    name: "Ferrous & Grey Iron Foundries",
    detail: "High-circulation green sand moulding lines seeking lower fresh silica sand intake.",
  },
  {
    name: "Automotive Component Castings",
    detail: "Precision casting units requiring consistent AFS grain fineness and low LOI.",
  },
  {
    name: "Pump, Valve & Industrial Castings",
    detail: "Foundries managing heavy lump knock-out sand and strict surface-finish standards.",
  },
  {
    name: "Ductile & SG Iron Units",
    detail: "Operations balancing bentonite recovery, active clay control, and waste reduction.",
  },
];
