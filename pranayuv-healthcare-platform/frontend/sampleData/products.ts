import { Product } from "../types";
import { resolveCatalogImageUrl } from '../utils/catalogImages';

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 1001,
    name: 'Motorized ICU Five-Function Bed - Platinum Series',
    category: 'ICU Beds',
    description: 'Heavy-duty motorized ICU bed with five function adjustments, ABS removable panels, and reinforced stainless-steel frame for critical care environments.',
    specifications: 'Load capacity: 250 kg; Power: 24V DC; Side rails: Collapsible ABS; Warranty: 2 years',
    features: ['Electronic height adjustment', 'Trendelenburg', 'Adjustable backrest', 'IV pole mount'],
    imageUrl: resolveCatalogImageUrl('Motorized ICU Five Function Bed', 'ICU Beds'),
    price: 145000.0,
    inStock: true
  },
  {
    id: 1002,
    name: 'Fowler Two-Function Ward Bed - ComfortLine',
    category: 'Fowler Beds',
    description: 'Economical two-function Fowler bed designed for general wards with durable mattress support and easy-to-clean ABS head and foot panels.',
    specifications: 'Load capacity: 180 kg; Manual backrest & height; Finish: Powder-coated steel',
    features: ['Manual Fowler mechanism', 'ABS panels', 'Easy-clean surfaces'],
    imageUrl: resolveCatalogImageUrl('Fowler Two Function Hospital Bed with ABS Panel', 'Fowler Beds'),
    price: 32000.0,
    inStock: true
  },
  {
    id: 1003,
    name: 'Semi-Fowler Bed with Gas Spring Assist',
    category: 'Semi Fowler Beds',
    description: 'Semi-Fowler bed with gas spring assist for smooth positioning and enhanced patient comfort in recovery wards and post-op areas.',
    specifications: 'Gas spring assisted backrest; Anti-slip bed base; Removable side rails',
    features: ['Gas spring assist', 'Ergonomic side rails'],
    imageUrl: resolveCatalogImageUrl('Semi Fowler Beds', 'Semi Fowler Beds'),
    price: 37800.0,
    inStock: true
  },
  {
    id: 1004,
    name: 'Attendant Side Bed - Companion Series',
    category: 'Attendant Beds',
    description: 'Compact attendant bed for caregivers and attendants, foldable design and light-weight frame for easy storage.',
    specifications: 'Foldable frame; Mattress included; Finish: Antimicrobial fabric',
    features: ['Foldable', 'Mattress included'],
    imageUrl: resolveCatalogImageUrl('Folding Stainless Steel Stretcher Trolley', 'Stretchers'),
    price: 7600.0,
    inStock: true
  },
  {
    id: 1005,
    name: 'Bedside Locker - Deluxe Stainless Top',
    category: 'Lockers',
    description: 'Stainless-steel top bedside locker with lockable drawer and easy-glide castors suitable for hospital rooms and long-term care.',
    specifications: 'Material: SS304 top; Lockable drawer; Castors with brakes',
    features: ['Lockable drawer', 'SS top'],
    imageUrl: resolveCatalogImageUrl('Bedside Locker Deluxe with Stainless Steel Top', 'Storage'),
    price: 6500.0,
    inStock: true
  },
  {
    id: 1006,
    name: 'Hydraulic Treatment Table - Multi-purpose',
    category: 'Treatment Tables',
    description: 'Hydraulic treatment table with adjustable height, washable upholstery and instrument tray compatibility for outpatient departments.',
    specifications: 'Hydraulic lift; Upholstery: Medical-grade PU; Load: 200 kg',
    features: ['Hydraulic height adjustment', 'Washable upholstery'],
    imageUrl: resolveCatalogImageUrl('Hydraulic Treatment Table - Multi-purpose', 'Treatment Tables'),
    price: 18500.0,
    inStock: true
  },
  {
    id: 1007,
    name: 'Examination Couch with Adjustable Backrest',
    category: 'Examination Couches',
    description: 'Robust examination couch with padded mattress, adjustable backrest and integrated paper roll holder for clinical examination rooms.',
    specifications: 'Backrest angle: 0-70°; Paper roll holder included; Frame: Powder-coated steel',
    features: ['Adjustable backrest', 'Paper holder'],
    imageUrl: resolveCatalogImageUrl('Examination Couch with Adjustable Backrest', 'Examination Couches'),
    price: 28500.0,
    inStock: true
  },
  {
    id: 1008,
    name: 'Folding Stretcher Trolley - Emergency Grade',
    category: 'Stretchers',
    description: 'Lightweight folding stretcher trolley with 4-wheel locking system and durable canvas for emergency transport.',
    specifications: 'Foldable; Wheel lock system; Weight capacity: 180 kg',
    features: ['Folding', 'Wheel locks'],
    imageUrl: resolveCatalogImageUrl('Folding Stretcher Trolley - Emergency Grade', 'Stretchers'),
    price: 18500.0,
    inStock: false
  },
  {
    id: 1009,
    name: 'Three-Shelf Instrument Trolley - Surgical Grade',
    category: 'Instrument Trolleys',
    description: 'Surgical-grade stainless steel instrument trolley with three removable shelves for operating rooms and sterilization departments.',
    specifications: 'Material: SS304; Shelves: Removable; Castors: 75mm',
    features: ['Removable shelves', 'High load rating'],
    imageUrl: resolveCatalogImageUrl('Three-Shelf Instrument Trolley - Surgical Grade', 'Instrument Trolleys'),
    price: 16000.0,
    inStock: true
  },
  {
    id: 1010,
    name: 'Mayo Instrument Trolley - Height Adjustable',
    category: 'Mayo Trolleys',
    description: 'Height-adjustable Mayo trolley with polished stainless tray and locking base for surgical convenience.',
    specifications: 'Tray: SS304; Height adjustable; Locking base',
    features: ['Height adjustable', 'Polished tray'],
    imageUrl: resolveCatalogImageUrl('Mayo Instrument Trolley - Height Adjustable', 'Mayo Trolleys'),
    price: 9500.0,
    inStock: true
  },
  {
    id: 1011,
    name: 'ECG Trolley with Cable Management',
    category: 'ECG Trolleys',
    description: 'Dedicated ECG trolley with cable management hooks and a compact footprint for cardiology departments.',
    specifications: 'Cable hooks; SS construction; Locking wheels',
    features: ['Cable management', 'Compact footprint'],
    imageUrl: resolveCatalogImageUrl('ECG Trolley with Cable Management', 'ECG Trolleys'),
    price: 11500.0,
    inStock: true
  },
  {
    id: 1012,
    name: 'Stainless Steel IV Stand - Quad Hook',
    category: 'IV Stands',
    description: 'Mobile stainless steel IV stand with four hook attachments and a stable base for ward use.',
    specifications: 'Hooks: 4; Base: 4-caster; Material: SS304',
    features: ['Quad hook', 'Stable base'],
    imageUrl: resolveCatalogImageUrl('Stainless Steel IV Stand - Quad Hook', 'IV Stands'),
    price: 8500.0,
    inStock: true
  }
];
