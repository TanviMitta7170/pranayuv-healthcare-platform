const catalogImageMap: Record<string, string> = {
  'Motorized ICU Five Function Bed': '/catalog/page-02.jpg',
  'Gynecology Examination Couch with Back Rest': '/catalog/page-11.jpg',
  'OT Deluxe Stainless Steel Crash Cart': '/catalog/page-71.jpg',
  'Folding Stainless Steel Stretcher Trolley': '/catalog/page-82.jpg',
  'Stainless Steel IV Stand with Wheels': '/catalog/page-94.jpg',
  'Stainless Steel Monitor Trolley with Electrical Sockets': '/catalog/page-69.jpg',
  'Three Shelf Stainless Steel Instrument Trolley': '/catalog/page-76.jpg',
  'Fowler Two Function Hospital Bed with ABS Panel': '/catalog/page-13.jpg',
  'ECG Trolley Stainless Steel with Imported Wheels': '/catalog/page-70.jpg',
  'Bedside Locker Deluxe with Stainless Steel Top': '/catalog/page-76.jpg'
};

const categoryFallbacks: Record<string, string> = {
  'ICU Beds': '/catalog/page-02.jpg',
  'Fowler Beds': '/catalog/page-13.jpg',
  'Semi Fowler Beds': '/catalog/page-13.jpg',
  'Attendant Beds': '/catalog/page-15.jpg',
  'Lockers': '/catalog/page-76.jpg',
  'Treatment Tables': '/catalog/page-46.jpg',
  'Examination Couches': '/catalog/page-46.jpg',
  'Stretchers': '/catalog/page-82.jpg',
  'Instrument Trolleys': '/catalog/page-76.jpg',
  'Mayo Trolleys': '/catalog/page-67.jpg',
  'ECG Trolleys': '/catalog/page-70.jpg',
  'IV Stands': '/catalog/page-94.jpg',
  'Utility Equipment': '/catalog/page-100.jpg',
  'Utility Trolleys': '/catalog/page-105.jpg',
  'Storage': '/catalog/page-76.jpg',
  'Mobile Equipment': '/catalog/page-71.jpg',
  'Stools/IV Stands': '/catalog/page-86.jpg'
};

export function resolveCatalogImageUrl(name?: string, category?: string, fallback = '/catalog/page-02.jpg') {
  if (name && catalogImageMap[name]) return catalogImageMap[name];
  if (category && categoryFallbacks[category]) return categoryFallbacks[category];
  return fallback;
}
