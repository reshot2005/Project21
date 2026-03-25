export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  description: string;
  price: number;
  comparePrice?: number;
  stock: number;
  status: 'active' | 'draft';
  tags: string[];
  images: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface AppState {
  products: Product[];
  categories: Category[];
}

export type AppAction =
  | { type: 'ADD_PRODUCT'; payload: Product }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: string }
  | { type: 'BULK_DELETE'; payload: string[] }
  | { type: 'BULK_STATUS'; payload: { ids: string[]; status: 'active' | 'draft' } }
  | { type: 'ADD_CATEGORY'; payload: Category }
  | { type: 'DELETE_CATEGORY'; payload: string }
  | { type: 'RENAME_CATEGORY'; payload: { id: string; name: string } }
  | { type: 'LOAD_STATE'; payload: AppState };

export function generateSKU(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'SKU-';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export const initialCategories: Category[] = [
  { id: '1', name: 'Electronics' },
  { id: '2', name: 'Clothing' },
  { id: '3', name: 'Home & Garden' },
  { id: '4', name: 'Sports & Outdoors' },
  { id: '5', name: 'Beauty & Health' },
  { id: '6', name: 'Accessories' },
];

export const dummyProducts: Product[] = [
  {
    id: '1', name: 'Sony WH-1000XM5 Wireless Headphones', sku: 'SKU-SNY001',
    category: 'Electronics', description: 'Industry-leading noise cancellation with Auto NC Optimizer, crystal-clear hands-free calling, and up to 30 hours of battery life. Multipoint connection allows pairing with two Bluetooth devices simultaneously.',
    price: 348.00, comparePrice: 399.99, stock: 42, status: 'active',
    tags: ['noise-cancelling', 'wireless', 'sony', 'premium-audio'],
    images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop'],
    createdAt: '2024-01-10T08:30:00Z', updatedAt: '2024-06-15T14:20:00Z',
  },
  {
    id: '2', name: 'Nike Dri-FIT Running T-Shirt', sku: 'SKU-NKE002',
    category: 'Clothing', description: 'Lightweight, sweat-wicking Dri-FIT technology keeps you dry and comfortable on every run. Reflective elements for low-light visibility. Standard fit for a relaxed, easy feel.',
    price: 35.00, comparePrice: 45.00, stock: 230, status: 'active',
    tags: ['nike', 'running', 'dri-fit', 'athletic-wear'],
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop'],
    createdAt: '2024-01-18T10:00:00Z', updatedAt: '2024-05-20T09:15:00Z',
  },
  {
    id: '3', name: 'Apple Watch Series 9 GPS 45mm', sku: 'SKU-APL003',
    category: 'Electronics', description: 'The most powerful Apple Watch yet with S9 SiP chip, brighter Always-On Retina display, and new Double Tap gesture. Advanced health features including blood oxygen, ECG, and temperature sensing.',
    price: 429.00, comparePrice: 499.00, stock: 7, status: 'active',
    tags: ['apple', 'smartwatch', 'fitness-tracker', 'health'],
    images: ['https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400&h=400&fit=crop'],
    createdAt: '2024-02-01T11:00:00Z', updatedAt: '2024-07-10T16:45:00Z',
  },
  {
    id: '4', name: 'Monstera Deliciosa in Ceramic Planter', sku: 'SKU-PLT004',
    category: 'Home & Garden', description: 'A stunning 12-inch Monstera Deliciosa (Swiss Cheese Plant) potted in a handcrafted matte white ceramic planter. Low maintenance, thrives in indirect light. Perfect statement piece for any room.',
    price: 54.99, stock: 4, status: 'active',
    tags: ['indoor-plant', 'monstera', 'ceramic-pot', 'home-decor'],
    images: ['https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=400&fit=crop'],
    createdAt: '2024-02-14T09:30:00Z', updatedAt: '2024-04-22T11:00:00Z',
  },
  {
    id: '5', name: 'Manduka PRO Yoga Mat 6mm', sku: 'SKU-MND005',
    category: 'Sports & Outdoors', description: 'The gold standard in yoga mats. Dense cushioning protects joints without sacrificing stability. Closed-cell surface prevents sweat from seeping in. Lifetime guarantee. Made with non-toxic materials.',
    price: 120.00, comparePrice: 142.00, stock: 58, status: 'active',
    tags: ['yoga', 'manduka', 'premium', 'non-slip'],
    images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop'],
    createdAt: '2024-02-20T14:00:00Z', updatedAt: '2024-06-01T08:30:00Z',
  },
  {
    id: '6', name: 'Ray-Ban Aviator Classic Sunglasses', sku: 'SKU-RBN006',
    category: 'Accessories', description: 'The iconic Ray-Ban Aviator Classic in gold frame with G-15 green lenses. Originally designed for U.S. aviators in 1937. 100% UV protection. Includes branded case and cleaning cloth.',
    price: 163.00, comparePrice: 198.00, stock: 85, status: 'active',
    tags: ['ray-ban', 'aviator', 'sunglasses', 'classic'],
    images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop'],
    createdAt: '2024-03-01T10:00:00Z', updatedAt: '2024-07-15T13:20:00Z',
  },
  {
    id: '7', name: 'Nike Air Max 270 Running Shoes', sku: 'SKU-NKA007',
    category: 'Sports & Outdoors', description: 'Featuring Nike\'s biggest heel Air unit yet for a super-soft ride. Mesh upper for breathability, foam midsole for lightweight comfort. Bold design inspired by Air Max icons.',
    price: 150.00, comparePrice: 170.00, stock: 0, status: 'draft',
    tags: ['nike', 'air-max', 'running', 'sneakers'],
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'],
    createdAt: '2024-03-05T08:00:00Z', updatedAt: '2024-03-05T08:00:00Z',
  },
  {
    id: '8', name: 'Dyson Pure Cool Tower Air Purifier', sku: 'SKU-DYS008',
    category: 'Home & Garden', description: 'HEPA filter captures 99.97% of particles as small as 0.3 microns. Oscillating fan provides purified airflow throughout the room. Wi-Fi enabled with app control and air quality reports.',
    price: 449.99, comparePrice: 549.99, stock: 18, status: 'active',
    tags: ['dyson', 'air-purifier', 'smart-home', 'HEPA'],
    images: ['https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=400&fit=crop'],
    createdAt: '2024-03-12T12:00:00Z', updatedAt: '2024-08-01T10:30:00Z',
  },
  {
    id: '9', name: 'Levi\'s 501 Original Fit Jeans', sku: 'SKU-LEV009',
    category: 'Clothing', description: 'The original blue jean since 1873. Straight leg, button fly, sits at waist. 100% cotton denim with signature arcuate stitching on back pockets. A timeless wardrobe essential.',
    price: 69.50, comparePrice: 89.50, stock: 175, status: 'active',
    tags: ['levis', 'denim', 'jeans', 'classic'],
    images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop'],
    createdAt: '2024-03-20T09:00:00Z', updatedAt: '2024-06-30T15:00:00Z',
  },
  {
    id: '10', name: 'CeraVe Moisturizing Cream 19oz', sku: 'SKU-CRV010',
    category: 'Beauty & Health', description: 'Developed with dermatologists. Contains 3 essential ceramides to restore and maintain the skin\'s natural barrier. MVE technology for 24-hour hydration. Fragrance-free, non-comedogenic.',
    price: 18.99, stock: 340, status: 'active',
    tags: ['skincare', 'moisturizer', 'cerave', 'dermatologist-recommended'],
    images: ['https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop'],
    createdAt: '2024-04-01T07:30:00Z', updatedAt: '2024-07-20T11:00:00Z',
  },
  {
    id: '11', name: 'JBL Flip 6 Portable Bluetooth Speaker', sku: 'SKU-JBL011',
    category: 'Electronics', description: 'Powerful JBL Original Pro Sound with an optimized racetrack-shaped driver. IP67 waterproof and dustproof. 12 hours of playtime. PartyBoost enables wireless connection of multiple speakers.',
    price: 99.95, comparePrice: 129.95, stock: 63, status: 'active',
    tags: ['bluetooth-speaker', 'jbl', 'waterproof', 'portable'],
    images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop'],
    createdAt: '2024-04-10T13:00:00Z', updatedAt: '2024-08-05T09:45:00Z',
  },
  {
    id: '12', name: 'Patagonia Better Sweater Fleece Jacket', sku: 'SKU-PAT012',
    category: 'Clothing', description: 'Made with 100% recycled polyester fleece, dyed with a low-impact process. Sweater-knit face with fleece interior for warmth. Zippered pockets. Fair Trade Certified sewn.',
    price: 139.00, stock: 9, status: 'active',
    tags: ['patagonia', 'fleece', 'sustainable', 'outerwear'],
    images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop'],
    createdAt: '2024-04-18T10:30:00Z', updatedAt: '2024-07-25T14:15:00Z',
  },
  {
    id: '13', name: 'Minimalist Leather Watch – Rose Gold', sku: 'SKU-WCH013',
    category: 'Accessories', description: 'Elegant 36mm rose gold case with genuine Italian leather strap. Japanese quartz movement. Sapphire crystal glass. Water resistant to 30 meters. Unisex design.',
    price: 189.00, comparePrice: 245.00, stock: 22, status: 'active',
    tags: ['watch', 'minimalist', 'leather', 'rose-gold'],
    images: ['https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop'],
    createdAt: '2024-05-01T08:00:00Z', updatedAt: '2024-08-10T12:00:00Z',
  },
  {
    id: '14', name: 'Hydro Flask 32oz Wide Mouth Bottle', sku: 'SKU-HYD014',
    category: 'Sports & Outdoors', description: 'TempShield double-wall vacuum insulation keeps drinks cold 24 hours, hot 12 hours. BPA-free, phthalate-free. Durable 18/8 stainless steel. Fits most backcountry water filters and car cup holders.',
    price: 44.95, stock: 112, status: 'active',
    tags: ['hydro-flask', 'water-bottle', 'insulated', 'BPA-free'],
    images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop'],
    createdAt: '2024-05-15T11:00:00Z', updatedAt: '2024-08-12T08:30:00Z',
  },
  {
    id: '15', name: 'The Ordinary Niacinamide 10% + Zinc 1%', sku: 'SKU-ORD015',
    category: 'Beauty & Health', description: 'High-strength vitamin and mineral blemish formula. Reduces the appearance of skin blemishes and congestion. Balances visible sebum activity. Cruelty-free, vegan, gluten-free.',
    price: 6.50, stock: 520, status: 'active',
    tags: ['skincare', 'serum', 'the-ordinary', 'niacinamide'],
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop'],
    createdAt: '2024-05-22T09:00:00Z', updatedAt: '2024-08-15T10:00:00Z',
  },
  {
    id: '16', name: 'IKEA KALLAX Shelf Unit 4x4', sku: 'SKU-IKA016',
    category: 'Home & Garden', description: 'Versatile 4x4 cube shelf unit in white. Can be placed horizontally or vertically as a shelf or sideboard. Compatible with KALLAX inserts for drawers, doors, and boxes. Dimensions: 57 7/8" x 57 7/8".',
    price: 179.99, stock: 2, status: 'active',
    tags: ['ikea', 'shelf', 'storage', 'furniture'],
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop'],
    createdAt: '2024-06-01T14:00:00Z', updatedAt: '2024-08-18T16:30:00Z',
  },
  {
    id: '17', name: 'Adidas Ultraboost 22 Women\'s', sku: 'SKU-ADD017',
    category: 'Sports & Outdoors', description: 'Responsive BOOST midsole returns energy with every stride. Primeknit+ upper adapts to the foot\'s changing shape during the run. Continental Rubber outsole for extraordinary grip. Made with Parley Ocean Plastic.',
    price: 190.00, comparePrice: 210.00, stock: 0, status: 'draft',
    tags: ['adidas', 'ultraboost', 'running', 'women'],
    images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop'],
    createdAt: '2024-06-10T08:00:00Z', updatedAt: '2024-06-10T08:00:00Z',
  },
  {
    id: '18', name: 'Canvas Leather Backpack – Vintage', sku: 'SKU-BPK018',
    category: 'Accessories', description: 'Handcrafted from premium waxed canvas with full-grain leather trim. Padded laptop compartment fits 15" laptops. Brass hardware, YKK zippers. Adjustable shoulder straps. Capacity: 25L.',
    price: 129.00, comparePrice: 165.00, stock: 35, status: 'active',
    tags: ['backpack', 'canvas', 'leather', 'vintage'],
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop'],
    createdAt: '2024-06-20T10:30:00Z', updatedAt: '2024-08-20T09:00:00Z',
  },
];
export const initialState: AppState = {
  products: dummyProducts,
  categories: initialCategories,
};

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'LOAD_STATE':
      return action.payload;
    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(p => p.id === action.payload.id ? action.payload : p),
      };
    case 'DELETE_PRODUCT':
      return { ...state, products: state.products.filter(p => p.id !== action.payload) };
    case 'BULK_DELETE':
      return { ...state, products: state.products.filter(p => !action.payload.includes(p.id)) };
    case 'BULK_STATUS':
      return {
        ...state,
        products: state.products.map(p =>
          action.payload.ids.includes(p.id) ? { ...p, status: action.payload.status } : p
        ),
      };
    case 'ADD_CATEGORY':
      return { ...state, categories: [...state.categories, action.payload] };
    case 'DELETE_CATEGORY':
      return { ...state, categories: state.categories.filter(c => c.id !== action.payload) };
    case 'RENAME_CATEGORY':
      return {
        ...state,
        categories: state.categories.map(c =>
          c.id === action.payload.id ? { ...c, name: action.payload.name } : c
        ),
      };
    default:
      return state;
  }
}

const STORAGE_KEY = 'shopify-admin-state';

export function loadState(): AppState | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function saveState(state: AppState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}
