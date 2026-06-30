export const categories = [
  { id: 1, name: 'Elektronik', slug: 'elektronik', description: 'Alat elektronik dan gadget', productCount: 24, createdAt: '2025-01-15' },
  { id: 2, name: 'Pakaian', slug: 'pakaian', description: 'Pakaian pria dan wanita', productCount: 56, createdAt: '2025-01-16' },
  { id: 3, name: 'Makanan & Minuman', slug: 'makanan-minuman', description: 'Makanan dan minuman ringan', productCount: 89, createdAt: '2025-01-18' },
  { id: 4, name: 'Kesehatan', slug: 'kesehatan', description: 'Produk kesehatan dan kecantikan', productCount: 35, createdAt: '2025-02-01' },
  { id: 5, name: 'Rumah Tangga', slug: 'rumah-tangga', description: 'Perlengkapan rumah tangga', productCount: 42, createdAt: '2025-02-05' },
  { id: 6, name: 'Olahraga', slug: 'olahraga', description: 'Alat olahraga dan outdoor', productCount: 28, createdAt: '2025-02-10' },
  { id: 7, name: 'Mainan', slug: 'mainan', description: 'Mainan anak-anak', productCount: 31, createdAt: '2025-03-01' },
  { id: 8, name: 'Buku & Alat Tulis', slug: 'buku-alat-tulis', description: 'Buku dan perlengkapan kantor', productCount: 47, createdAt: '2025-03-10' },
];

export const products = [
  { id: 1, name: 'Samsung Galaxy S24 Ultra', sku: 'ELE-S24-001', barcode: '8999909123456', price: 18999000, stock: 15, category: 'Elektronik', image: null, createdAt: '2025-01-20' },
  { id: 2, name: 'MacBook Pro M3 14"', sku: 'ELE-MBP-002', barcode: '8999909123457', price: 32999000, stock: 8, category: 'Elektronik', image: null, createdAt: '2025-01-22' },
  { id: 3, name: 'Sony WH-1000XM5', sku: 'ELE-SON-003', barcode: '8999909123458', price: 3999000, stock: 23, category: 'Elektronik', image: null, createdAt: '2025-01-25' },
  { id: 4, name: 'Kemeja Oxford Pria', sku: 'PKN-OXF-001', barcode: '8999909123459', price: 249000, stock: 100, category: 'Pakaian', image: null, createdAt: '2025-02-01' },
  { id: 5, name: 'Celana Chino Slim Fit', sku: 'PKN-CHI-002', barcode: '8999909123460', price: 299000, stock: 75, category: 'Pakaian', image: null, createdAt: '2025-02-03' },
  { id: 6, name: 'Dress Wanita Floral', sku: 'PKN-DRE-003', barcode: '8999909123461', price: 349000, stock: 45, category: 'Pakaian', image: null, createdAt: '2025-02-05' },
  { id: 7, name: 'Indomie Goreng Karton', sku: 'MKN-IND-001', barcode: '8999909123462', price: 135000, stock: 200, category: 'Makanan & Minuman', image: null, createdAt: '2025-02-10' },
  { id: 8, name: 'Kopi Arabica 250g', sku: 'MKN-KOP-002', barcode: '8999909123463', price: 85000, stock: 60, category: 'Makanan & Minuman', image: null, createdAt: '2025-02-12' },
  { id: 9, name: 'Air Mineral 600ml (Dus)', sku: 'MKN-AIR-003', barcode: '8999909123464', price: 55000, stock: 150, category: 'Makanan & Minuman', image: null, createdAt: '2025-02-15' },
  { id: 10, name: 'Vitamin C 1000mg', sku: 'KSH-VIT-001', barcode: '8999909123465', price: 125000, stock: 90, category: 'Kesehatan', image: null, createdAt: '2025-02-20' },
  { id: 11, name: 'Sunscreen SPF 50', sku: 'KSH-SUN-002', barcode: '8999909123466', price: 85000, stock: 65, category: 'Kesehatan', image: null, createdAt: '2025-02-22' },
  { id: 12, name: 'Shampoo Anti Dandruff 400ml', sku: 'KSH-SHM-003', barcode: '8999909123467', price: 45000, stock: 120, category: 'Kesehatan', image: null, createdAt: '2025-02-25' },
  { id: 13, name: 'Set Peralatan Dapur 12pcs', sku: 'RMT-DPR-001', barcode: '8999909123468', price: 350000, stock: 30, category: 'Rumah Tangga', image: null, createdAt: '2025-03-01' },
  { id: 14, name: 'Handuk Mandi Premium', sku: 'RMT-HND-002', barcode: '8999909123469', price: 125000, stock: 55, category: 'Rumah Tangga', image: null, createdAt: '2025-03-03' },
  { id: 15, name: 'Sapu & Pel Set', sku: 'RMT-SAP-003', barcode: '8999909123470', price: 95000, stock: 40, category: 'Rumah Tangga', image: null, createdAt: '2025-03-05' },
  { id: 16, name: 'Sepatu Lari Nike Air', sku: 'OLR-NIK-001', barcode: '8999909123471', price: 1899000, stock: 20, category: 'Olahraga', image: null, createdAt: '2025-03-10' },
  { id: 17, name: 'Yoga Mat Premium', sku: 'OLR-YOG-002', barcode: '8999909123472', price: 299000, stock: 35, category: 'Olahraga', image: null, createdAt: '2025-03-12' },
  { id: 18, name: 'Dumbell Set 10kg', sku: 'OLR-DMB-003', barcode: '8999909123473', price: 450000, stock: 25, category: 'Olahraga', image: null, createdAt: '2025-03-15' },
  { id: 19, name: 'LEGO Classic 1100pcs', sku: 'MAI-LEG-001', barcode: '8999909123474', price: 850000, stock: 18, category: 'Mainan', image: null, createdAt: '2025-03-20' },
  { id: 20, name: 'Hot Wheels 5 Pack', sku: 'MAI-HOT-002', barcode: '8999909123475', price: 175000, stock: 45, category: 'Mainan', image: null, createdAt: '2025-03-22' },
  { id: 21, name: 'Boneka Beruang 50cm', sku: 'MAI-BON-003', barcode: '8999909123476', price: 199000, stock: 30, category: 'Mainan', image: null, createdAt: '2025-03-25' },
  { id: 22, name: 'Buku Atomic Habits', sku: 'BKU-ATH-001', barcode: '8999909123477', price: 120000, stock: 80, category: 'Buku & Alat Tulis', image: null, createdAt: '2025-04-01' },
  { id: 23, name: 'Notebook Premium A5', sku: 'BKU-NOT-002', barcode: '8999909123478', price: 45000, stock: 200, category: 'Buku & Alat Tulis', image: null, createdAt: '2025-04-03' },
  { id: 24, name: 'Pulpen Gel 0.5mm (Box 12)', sku: 'BKU-PUL-003', barcode: '8999909123479', price: 85000, stock: 150, category: 'Buku & Alat Tulis', image: null, createdAt: '2025-04-05' },
];

export const customers = [
  { id: 1, name: 'Budi Santoso', email: 'budi@email.com', phone: '081234567890', memberStatus: 'Gold', nfcUid: '04:A2:3B:CF:1E:5D:81', memberPoint: 2500, totalSpent: 12500000, joinDate: '2024-06-15' },
  { id: 2, name: 'Siti Rahmawati', email: 'siti@email.com', phone: '081234567891', memberStatus: 'Platinum', nfcUid: '04:A2:3B:CF:1E:5D:82', memberPoint: 8500, totalSpent: 42500000, joinDate: '2024-03-10' },
  { id: 3, name: 'Ahmad Hidayat', email: 'ahmad@email.com', phone: '081234567892', memberStatus: 'Silver', nfcUid: '04:A2:3B:CF:1E:5D:83', memberPoint: 800, totalSpent: 4200000, joinDate: '2024-09-20' },
  { id: 4, name: 'Dewi Lestari', email: 'dewi@email.com', phone: '081234567893', memberStatus: 'Gold', nfcUid: '04:A2:3B:CF:1E:5D:84', memberPoint: 3200, totalSpent: 16800000, joinDate: '2024-05-01' },
  { id: 5, name: 'Rudi Hartono', email: 'rudi@email.com', phone: '081234567894', memberStatus: 'Regular', nfcUid: null, memberPoint: 150, totalSpent: 750000, joinDate: '2025-01-10' },
  { id: 6, name: 'Maya Indah', email: 'maya@email.com', phone: '081234567895', memberStatus: 'Platinum', nfcUid: '04:A2:3B:CF:1E:5D:85', memberPoint: 12000, totalSpent: 62000000, joinDate: '2024-01-05' },
  { id: 7, name: 'Agus Prasetyo', email: 'agus@email.com', phone: '081234567896', memberStatus: 'Gold', nfcUid: '04:A2:3B:CF:1E:5D:86', memberPoint: 4500, totalSpent: 23500000, joinDate: '2024-07-12' },
  { id: 8, name: 'Rina Wijaya', email: 'rina@email.com', phone: '081234567897', memberStatus: 'Silver', nfcUid: '04:A2:3B:CF:1E:5D:87', memberPoint: 600, totalSpent: 3100000, joinDate: '2024-11-20' },
  { id: 9, name: 'Doni Saputra', email: 'doni@email.com', phone: '081234567898', memberStatus: 'Regular', nfcUid: null, memberPoint: 0, totalSpent: 250000, joinDate: '2025-04-01' },
  { id: 10, name: 'Fitri Handayani', email: 'fitri@email.com', phone: '081234567899', memberStatus: 'Gold', nfcUid: '04:A2:3B:CF:1E:5D:88', memberPoint: 2800, totalSpent: 14500000, joinDate: '2024-08-15' },
];

export const transactions = [
  { id: 'TRX-001', date: '2025-06-30 09:15:00', customer: 'Budi Santoso', items: 3, total: 385000, paymentMethod: 'QRIS', status: 'completed' },
  { id: 'TRX-002', date: '2025-06-30 09:45:00', customer: 'Siti Rahmawati', items: 5, total: 1250000, paymentMethod: 'Cash', status: 'completed' },
  { id: 'TRX-003', date: '2025-06-30 10:30:00', customer: 'Ahmad Hidayat', items: 2, total: 175000, paymentMethod: 'Bank Transfer', status: 'completed' },
  { id: 'TRX-004', date: '2025-06-30 11:00:00', customer: 'Walk-in Customer', items: 1, total: 18999000, paymentMethod: 'E-Wallet', status: 'completed' },
  { id: 'TRX-005', date: '2025-06-30 11:30:00', customer: 'Dewi Lestari', items: 4, total: 520000, paymentMethod: 'QRIS', status: 'completed' },
  { id: 'TRX-006', date: '2025-06-30 12:00:00', customer: 'Rudi Hartono', items: 2, total: 130000, paymentMethod: 'Cash', status: 'pending' },
  { id: 'TRX-007', date: '2025-06-30 12:30:00', customer: 'Maya Indah', items: 6, total: 3450000, paymentMethod: 'Bank Transfer', status: 'completed' },
  { id: 'TRX-008', date: '2025-06-30 13:00:00', customer: 'Agus Prasetyo', items: 3, total: 980000, paymentMethod: 'E-Wallet', status: 'completed' },
  { id: 'TRX-009', date: '2025-06-30 13:30:00', customer: 'Rina Wijaya', items: 1, total: 85000, paymentMethod: 'QRIS', status: 'completed' },
  { id: 'TRX-010', date: '2025-06-30 14:00:00', customer: 'Walk-in Customer', items: 2, total: 240000, paymentMethod: 'Cash', status: 'cancelled' },
  { id: 'TRX-011', date: '2025-06-29 10:00:00', customer: 'Fitri Handayani', items: 3, total: 450000, paymentMethod: 'E-Wallet', status: 'completed' },
  { id: 'TRX-012', date: '2025-06-29 10:30:00', customer: 'Doni Saputra', items: 1, total: 850000, paymentMethod: 'QRIS', status: 'completed' },
];

export const reports = [
  { date: '2025-06-01', revenue: 12500000, transactions: 45, productsSold: 120 },
  { date: '2025-06-02', revenue: 9800000, transactions: 38, productsSold: 95 },
  { date: '2025-06-03', revenue: 14200000, transactions: 52, productsSold: 145 },
  { date: '2025-06-04', revenue: 11000000, transactions: 41, productsSold: 110 },
  { date: '2025-06-05', revenue: 13500000, transactions: 48, productsSold: 130 },
  { date: '2025-06-06', revenue: 8900000, transactions: 35, productsSold: 88 },
  { date: '2025-06-07', revenue: 7500000, transactions: 28, productsSold: 72 },
  { date: '2025-06-08', revenue: 6800000, transactions: 25, productsSold: 65 },
  { date: '2025-06-09', revenue: 15500000, transactions: 55, productsSold: 160 },
  { date: '2025-06-10', revenue: 13100000, transactions: 47, productsSold: 125 },
  { date: '2025-06-11', revenue: 11900000, transactions: 43, productsSold: 115 },
  { date: '2025-06-12', revenue: 10500000, transactions: 39, productsSold: 100 },
  { date: '2025-06-13', revenue: 9800000, transactions: 36, productsSold: 92 },
  { date: '2025-06-14', revenue: 7200000, transactions: 27, productsSold: 70 },
  { date: '2025-06-15', revenue: 6000000, transactions: 22, productsSold: 58 },
  { date: '2025-06-16', revenue: 14800000, transactions: 51, productsSold: 140 },
  { date: '2025-06-17', revenue: 12600000, transactions: 44, productsSold: 118 },
  { date: '2025-06-18', revenue: 11300000, transactions: 40, productsSold: 108 },
  { date: '2025-06-19', revenue: 10200000, transactions: 37, productsSold: 96 },
  { date: '2025-06-20', revenue: 15700000, transactions: 56, productsSold: 165 },
  { date: '2025-06-21', revenue: 13800000, transactions: 49, productsSold: 135 },
  { date: '2025-06-22', revenue: 8100000, transactions: 32, productsSold: 78 },
  { date: '2025-06-23', revenue: 14500000, transactions: 53, productsSold: 142 },
  { date: '2025-06-24', revenue: 12800000, transactions: 46, productsSold: 122 },
  { date: '2025-06-25', revenue: 11500000, transactions: 42, productsSold: 112 },
  { date: '2025-06-26', revenue: 14100000, transactions: 50, productsSold: 138 },
  { date: '2025-06-27', revenue: 10800000, transactions: 40, productsSold: 105 },
  { date: '2025-06-28', revenue: 9500000, transactions: 34, productsSold: 85 },
  { date: '2025-06-29', revenue: 13200000, transactions: 48, productsSold: 128 },
  { date: '2025-06-30', revenue: 7650000, transactions: 28, productsSold: 75 },
];

export const salesByCategory = [
  { name: 'Elektronik', value: 35 },
  { name: 'Pakaian', value: 20 },
  { name: 'Makanan', value: 15 },
  { name: 'Kesehatan', value: 12 },
  { name: 'Rumah Tangga', value: 8 },
  { name: 'Olahraga', value: 5 },
  { name: 'Mainan', value: 3 },
  { name: 'Buku', value: 2 },
];

export const queueItems = [
  { id: 1, number: 'A001', customer: 'Budi Santoso', service: 'Cashier', status: 'serving', startTime: '10:00', estimatedTime: '10:15' },
  { id: 2, number: 'A002', customer: 'Siti Rahmawati', service: 'Cashier', status: 'waiting', startTime: '10:02', estimatedTime: '10:20' },
  { id: 3, number: 'A003', customer: 'Ahmad Hidayat', service: 'Customer Service', status: 'waiting', startTime: '10:05', estimatedTime: '10:30' },
  { id: 4, number: 'A004', customer: 'Dewi Lestari', service: 'Cashier', status: 'waiting', startTime: '10:08', estimatedTime: '10:25' },
  { id: 5, number: 'A005', customer: 'Rudi Hartono', service: 'Pickup', status: 'waiting', startTime: '10:10', estimatedTime: '10:35' },
  { id: 6, number: 'A006', customer: 'Maya Indah', service: 'Cashier', status: 'waiting', startTime: '10:12', estimatedTime: '10:30' },
  { id: 7, number: 'A007', customer: 'Agus Prasetyo', service: 'Customer Service', status: 'waiting', startTime: '10:15', estimatedTime: '10:45' },
  { id: 8, number: 'B001', customer: 'Fitri Handayani', service: 'Cashier', status: 'waiting', startTime: '10:18', estimatedTime: '10:40' },
  { id: 9, number: 'B002', customer: 'Doni Saputra', service: 'Pickup', status: 'waiting', startTime: '10:20', estimatedTime: '10:50' },
];

export const memberLevels = [
  { name: 'Regular', color: 'var(--neutral-400)', minSpent: 0, discount: 0, benefits: ['Basic service'] },
  { name: 'Silver', color: 'var(--neutral-500)', minSpent: 1000000, discount: 2, benefits: ['2% discount', 'Birthday voucher'] },
  { name: 'Gold', color: 'var(--warning)', minSpent: 10000000, discount: 5, benefits: ['5% discount', 'Birthday voucher', 'Free shipping'] },
  { name: 'Platinum', color: 'var(--neutral-700)', minSpent: 30000000, discount: 10, benefits: ['10% discount', 'Birthday voucher', 'Free shipping', 'Priority support'] },
];

export const userProfile = {
  name: 'Aditya Alif Santoso',
  email: 'aditya@eretail.com',
  role: 'Admin',
  avatar: null,
  joinDate: '2024-01-15',
  store: 'E-Retail - Jakarta Pusat',
  phone: '081234567890',
  bio: 'Senior store administrator with 5+ years of experience in retail management.',
  preferences: {
    language: 'Indonesia',
    currency: 'IDR',
    dateFormat: 'DD/MM/YYYY',
    notifications: true,
  }
};

export const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Categories', path: '/categories', icon: 'FolderTree' },
  { label: 'Products', path: '/products', icon: 'Package' },
  { label: 'Customers', path: '/customers', icon: 'Users' },
  { label: 'Cashier', path: '/cashier', icon: 'ShoppingCart' },
  { label: 'Delivery', path: '/delivery', icon: 'Truck' },
  { label: 'Queue', path: '/queue', icon: 'ClipboardList' },
  { label: 'Reports', path: '/reports', icon: 'BarChart3' },
  { label: 'Profile', path: '/profile', icon: 'UserCircle' },
];

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const recentTransactions = transactions.slice(0, 5);
