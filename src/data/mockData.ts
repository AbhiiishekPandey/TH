import {
  StockItem,
  Order,
  CuttingJob,
  ProcessingJob,
  FabricationJob,
  FinishedGood,
  Staff,
  NavigationItem
} from '../types';

export const navigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'DashBoard',
    icon: 'LayoutDashboard',
    isActive: true,
  },
  {
    id: 'stock',
    label: 'Stock',
    icon: 'Package',
    isExpanded: true,
    children: [
      { id: 'cut-stock', label: 'Cut Stock' },
      { id: 'cloth-stock', label: 'Cloth Stock' },
      { id: 'retail-stock', label: 'Retail Stock' },
      { id: 'embroidery-sticker', label: 'Embroidery & Sticker' },
      { id: 'wholesale-stock', label: 'Wholesale Stock' },
      { id: 'dead-stock', label: 'Dead Stock' },
      { id: 'raw-material', label: 'Raw Material' },
    ]
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: 'ShoppingCart',
    children: [
      { id: 'retail-orders', label: 'Retail' },
      { id: 'wholesale-orders', label: 'Wholesale' },
    ]
  },
  {
    id: 'staff',
    label: 'Staff',
    icon: 'Users',
  },
  {
    id: 'more',
    label: 'More',
    icon: 'MoreHorizontal',
  },
];

export const cuttingJobs: CuttingJob[] = [
  {
    id: '1',
    product: 'Pent B.Green Binny + Perfect',
    fabric: 'Cotton Blend',
    sizes: [
      { size: '30', quantity: 10 },
      { size: '32', quantity: 10 },
      { size: '34', quantity: 10 },
    ],
    status: 'in-progress',
    assignedTo: 'Cutting Team A',
  },
];

export const processingJobs: ProcessingJob[] = [
  {
    id: '1',
    orderNumber: '496',
    product: 'Pent - Order - 496',
    customer: 'fs Pahwa',
    assignedTo: 'Khurshid',
    sizes: [
      { size: '32', quantity: 12 },
      { size: '34', quantity: 12 },
    ],
    status: 'processing',
  },
];

export const fabricationJobs: FabricationJob[] = [
  {
    id: '1',
    fabricator: 'Fs Shemre',
    product: 'Custom Fabrication',
    customer: 'Premium Client',
    givenDate: '28/7',
    status: 'in-progress',
  },
  {
    id: '2',
    fabricator: 'Fs WH R/c + Sunrise',
    product: 'Specialty Fabrication',
    customer: 'hkt Sukhdev Emb',
    givenDate: '21/7',
    status: 'assigned',
  },
];

export const finishedGoods: FinishedGood[] = [
  {
    id: '1',
    product: 'Fs Bal Vikasp',
    customer: 'Premium Collection',
    sizes: [
      { size: '26', quantity: 0 },
      { size: '28', quantity: 1 },
      { size: '32', quantity: 3 },
    ],
    totalQuantity: 4,
  },
  {
    id: '2',
    product: 'H-Ho WH',
    customer: 'Wholesale Collection',
    sizes: [
      { size: '65', quantity: 0 },
      { size: '75', quantity: 2 },
      { size: '4', quantity: 3 },
    ],
    totalQuantity: 5,
  },
];

export const orders: Order[] = [
  {
    id: '1',
    orderNumber: '496',
    customerName: 'Name',
    product: 'fs 32 Pahwa',
    quantity: 24,
    deliveryDate: '1/8',
    status: 'processing',
    type: 'retail',
  },
];

export const stockItems: StockItem[] = [
  {
    id: '1',
    name: 'Cotton Fabric - Green',
    category: 'Raw Material',
    quantity: 500,
    unit: 'meters',
    lastUpdated: '2024-01-15',
  },
  {
    id: '2',
    name: 'Polyester Blend',
    category: 'Raw Material',
    quantity: 300,
    unit: 'meters',
    lastUpdated: '2024-01-14',
  },
];

export const staffMembers: Staff[] = [
  {
    id: '1',
    name: 'Khurshid',
    role: 'Production Supervisor',
    department: 'Production',
    status: 'active',
  },
  {
    id: '2',
    name: 'Shemre',
    role: 'Fabricator',
    department: 'Fabrication',
    status: 'active',
  },
];
