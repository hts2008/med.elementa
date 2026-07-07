// Brand constants
export const BRAND = {
  name: 'ELEMENTA',
  sub: 'MED',
  product: 'Plain 11092',
  materialCode: 'ELM-MED-PV-11092',
  tagline: 'Hospital textile base fabric researched and developed by ELEMENTA.',
} as const;

// Material specs
export const MATERIAL_SPECS = [
  { icon: 'tag', label: 'Material Code', value: 'ELM-MED-PV-11092' },
  { icon: 'grid', label: 'Fabric Name', value: 'Plain 11092' },
  { icon: 'hash', label: 'Construction', value: '110 x 92' },
  { icon: 'weave', label: 'Weave Type', value: '1/1 Woven' },
  { icon: 'ruler', label: 'Fabric Width', value: '150 cm' },
  { icon: 'composition', label: 'Composition', value: '80% Polyester / 20% Viscose' },
  { icon: 'weight', label: 'Weight', value: '110 gr/m²' },
] as const;

// Features
export const FEATURES = [
  { title: 'Soft', description: 'Gentle on contact', icon: 'soft' },
  { title: 'Smooth', description: 'Stable surface', icon: 'smooth' },
  { title: 'Breathable', description: 'Supports airflow', icon: 'breathable' },
  { title: 'Good absorbency', description: 'Supports moisture management', icon: 'absorbency' },
] as const;

// Values
export const VALUES = [
  { title: 'Comfort in use', description: 'Suitable for healthcare staff and patients.' },
  { title: 'Suitable for hospital operations', description: 'Easy to integrate into daily textile systems.' },
  { title: 'Professional appearance', description: 'Clean, neat surface suitable for healthcare environments.' },
  { title: 'Scalable development', description: 'One fabric platform for multiple hospital product groups.' },
] as const;

// Medical Uniforms
export const MEDICAL_UNIFORMS = [
  { id: '01', title: 'Doctors', description: 'Clean, professional, suitable for everyday use.' },
  { id: '02', title: 'Nurses', description: 'Easy to move in, easy to wear, suitable for long shifts.' },
  { id: '03', title: 'Technicians', description: 'Balanced between functionality and professional appearance.' },
  { id: '04', title: 'Pharmacists / Care Assistants', description: 'Prioritizes cleanliness, durability, and ease of management.' },
] as const;

// Patient Apparel
export const PATIENT_APPAREL = [
  { title: 'Patient Top', description: 'Easy to wear, easy to remove.' },
  { title: 'Patient Pants', description: 'Comfortable for movement, easy to use.' },
  { title: 'Inpatient Set', description: 'Coordinated, presentable, suitable for daily use.' },
] as const;

// Hospital Bedding
export const HOSPITAL_BEDDING = [
  { title: 'Bed Sheet', description: 'Secure fit, low wrinkling, colorfast.' },
  { title: 'Pillowcase', description: 'Soft, breathable, supports absorbency.' },
  { title: 'Cover Sheet', description: 'Lightweight, durable, easy to fold.' },
  { title: 'Mattress Cover', description: 'Protects the mattress, durable, easy to clean.' },
] as const;

// Operational Products
export const OPERATIONAL_PRODUCTS = [
  'Light Wipe Towel', 'Cover Towel', 'Multi-purpose Towel', 'Linen Bag',
  'Laundry Bag', 'Equipment Cover', 'Trolley Cover', 'Bedside Curtain',
] as const;

// Quality Tests
export const QUALITY_TESTS = [
  'Material inspection', 'Dimensional stability', 'Colorfastness',
  'Air permeability', 'Absorbency assessment', 'Wear and wash testing', 'Production consistency',
] as const;

// Claim Controls
export const CLAIM_CONTROLS = [
  'No unsupported claims', 'No sterile claim', 'No surgical claim', 'No PPE claim',
] as const;

// Partnership Steps
export const PARTNERSHIP_STEPS = [
  { step: '01', title: 'Requirement alignment', description: 'Define product groups, usage context, quantity, color, and operational needs.' },
  { step: '02', title: 'Material and product sampling', description: 'Select fabric variant, develop sample, review fit, color, logo, and details.' },
  { step: '03', title: 'Pilot production', description: 'Produce a controlled pilot batch, collect usage feedback, refine standards.' },
  { step: '04', title: 'Standardization and reorder', description: 'Lock specifications, QC checklist, color system, sizing, and reorder process.' },
] as const;

// Breakpoints
export const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
  desktop: 1200,
  wide: 1440,
} as const;
