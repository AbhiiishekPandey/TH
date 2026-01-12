export interface StockItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  lastUpdated: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  product: string;
  quantity: number;
  deliveryDate: string;
  status: 'pending' | 'processing' | 'completed' | 'delivered';
  type: 'retail' | 'wholesale';
}

export interface CuttingJob {
  id: string;
  product: string;
  fabric: string;
  sizes: {
    size: string;
    quantity: number;
  }[];
  status: 'pending' | 'in-progress' | 'completed';
  assignedTo?: string;
}

export interface ProcessingJob {
  id: string;
  orderNumber: string;
  product: string;
  customer: string;
  assignedTo: string;
  sizes: {
    size: string;
    quantity: number;
  }[];
  status: 'processing' | 'issue' | 'completed';
  issue?: string;
}

export interface FabricationJob {
  id: string;
  fabricator: string;
  product: string;
  customer: string;
  givenDate: string;
  status: 'assigned' | 'in-progress' | 'delivered';
  deliveryDate?: string;
}

export interface FinishedGood {
  id: string;
  product: string;
  customer: string;
  sizes: {
    size: string;
    quantity: number;
  }[];
  totalQuantity: number;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  department: string;
  status: 'active' | 'inactive';
}

export interface NavigationItem {
  id: string;
  label: string;
  icon?: any;
  path?: string;
  href?: string;
  children?: NavigationItem[];
  isActive?: boolean;
  isExpanded?: boolean;
}

// Domain types derived from provided database structure sketches

// Shared primitives
export type UUID = string;
export type DateISO = string; // YYYY-MM-DD or ISO8601
export type DateTimeISO = string; // ISO8601

// 14. Items
export type ItemGender = 'M' | 'F' | 'U';
export type ItemType = 'tailor-made' | 'ready-made';
export interface Item {
  id: UUID;
  name: string;
  symbol: string; // short code or symbol (3 chars)
  itemType: ItemType;
  gender: ItemGender;
  stageCode?: string;
}

// 18. Color List
export interface Color {
  id: UUID;
  colorName: string;
  applicability?: string; // notes where usable
}

// 3. Cloth Type
export interface ClothType {
  id: UUID;
  name: string;
}

// 4. Cloth Stock
export interface ClothStock {
  id: UUID;
  clothTypeId: UUID;
  clothColorId?: UUID; // link to Color
  design?: string;
  quality?: string;
  unit?: string; // unit string
}

// 11. Label Stock
export interface LabelStock {
  id: UUID;
  orgDressId: UUID;
  quantity: number;
}

// Organization and dresses
export interface Organization {
  id: UUID;
  name: string;
  orgName?: string; // alias
  phone?: string;
  email?: string;
  gstin?: string;
  address?: string;
  branch?: string;
  orgType?: string;
}

export interface OrgDress {
  id: UUID;
  orgDressName: string;
  orgId: UUID;
  itemId: UUID; // reference to Item
  primaryColor?: string;
  label?: 'none' | 'embroidery' | 'logo' | 'label';
  materialSpec?: string;
  remarks?: string;
  extensionRate?: number;
}

export interface OrgDressExtension {
  id: UUID;
  orgDressId: UUID;
  secondaryColor?: string;
  extensionDetail?: string;
}

// 12. Process Stage
export type ProcessStageName =
  | 'Jasting/Elastic'
  | 'Stitching'
  | 'Kaaj/Button'
  | 'Overlock'
  | 'Thang/Cutting'
  | 'Press/Packing'
  | 'Labeling'
  | 'Fabrication'
  | 'Processed';

export interface ProcessStage {
  id: UUID;
  stageName: ProcessStageName | string;
}

// 19. Processing rate
export interface ProcessingRate {
  id: UUID;
  processStageId: UUID;
  orgDressId: UUID;
  employeeId: UUID;
  rate: number;
}

// Staff and roles
export interface EmployeeRole {
  id: UUID;
  role: string;
}

export interface EmployeeDetail {
  id: UUID;
  name: string;
  idDetail?: string; // govt id or internal code
  balance?: number;
  roleId?: UUID;
  phone?: string;
}

export type TransactionType = 'debit' | 'credit';
export type PaymentMode = 'cash' | 'online' | 'kind';

export interface EmployeeAccountTxn {
  id: UUID;
  employeeId: UUID;
  amount: number;
  transaction: TransactionType;
  balance?: number;
  datetime: DateTimeISO;
  mode: PaymentMode;
  remarks?: string;
}

// 1. Cutting Process
export type OrderStatus = 'in-queue' | 'in-process' | 'ready' | 'delivered' | 'cancelled';
export interface CuttingProcess {
  id: UUID;
  employeeId?: UUID;
  orgDressId: UUID;
  orderId?: UUID;
  sgStr?: string; // size-group string
  status: OrderStatus | 'assigned' | 'processing' | 'processed';
  dateGiven?: DateISO;
  dateReady?: DateISO;
  reworks?: string;
}

// 2. Cloth Cutting
export type CutType = 'primary' | 'secondary' | 'pocket';
export interface ClothCutting {
  id: UUID;
  cuttingProcessId: UUID;
  clothStockId: UUID;
  lotUsed?: string;
  balanceCloth?: number;
  cutType?: CutType;
  cutRate?: number;
}

// 5. Cut Stock
export interface CutStock {
  id: UUID;
  cuttingProcessId: UUID;
  sgStr?: string;
}

// 13. Processing
export type ProcessingStatus = 'processing' | 'processed' | 'cancelled';
export interface ProcessingRecord {
  id: UUID;
  cutStockId: UUID;
  sgStr?: string;
  employeeId: UUID;
  stageId: UUID;
  status: ProcessingStatus;
  givenDate?: DateISO;
  workBreakdown?: string;
  readyDate?: DateISO;
  remarks?: string;
}

// 15. Dead Stock
export interface DeadStock {
  id: UUID;
  sellingStockId?: UUID;
  clothStockId?: UUID;
  pocketStockId?: UUID;
  cutStockId?: UUID;
  quantity: number;
  partOrWhole?: 'part' | 'whole';
  unit?: string;
  reimbursible?: boolean;
  remarks?: string;
  repairStatus?: string;
  createdAt: DateTimeISO;
}

// 16. Kharcha (expense tied to processing)
export interface Kharcha {
  id: UUID;
  processingId: UUID;
  clothStockId?: UUID;
  lotUsed?: string;
  balanceCloth?: number;
  deadStockId?: UUID;
  datetime: DateTimeISO;
}

// 20. Selling Stock
export interface SellingStock {
  id: UUID;
  orgDressId: UUID;
  brand?: string;
  orderId?: UUID;
  size?: string;
  quantity: number;
  design?: string;
  price?: number;
  remarks?: string;
}

// 21. Sales History
export type SupplyType = 'inward' | 'outward';
export interface SalesHistory {
  id: UUID;
  invoiceNo: string;
  date: DateISO;
  total: number;
  paymentDetail?: string;
  supplyType: SupplyType;
}

// 22. Sales Detail
export interface SalesDetail {
  id: UUID;
  salesHistoryId: UUID;
  barcodeId: UUID;
  quantity: number;
}

// 23. Orders
export type OrderType = 'retail' | 'wholesale' | 'custom';
export interface OrderRecord {
  id: UUID;
  orgId: UUID;
  branch?: string;
  date: DateISO;
  eta?: DateISO;
  orderType: OrderType;
  advance?: number;
  status: OrderStatus;
  reworks?: string;
  customerDetail?: string;
}

// 24. Order Details
export interface OrderDetailRecord {
  id: UUID;
  orderId: UUID;
  orgDressId: UUID;
  sgStr?: string;
  customization?: string;
}

// 25. Discount Coupons
export interface DiscountCoupon {
  id: UUID;
  couponCode: string;
  percent?: number;
  upto?: number;
  createdAt: DateTimeISO;
  validity?: DateISO;
  phoneNumber?: string;
}

// 26. Barcode Detail
export interface BarcodeDetail {
  id: UUID;
  barcode: string;
  sellingStockId?: UUID;
  processingId?: UUID;
  clothStockId?: UUID;
  cutStockId?: UUID;
  discountCouponId?: UUID;
  salesHistoryId?: UUID;
  pocketStockId?: UUID;
  orderId?: UUID;
}