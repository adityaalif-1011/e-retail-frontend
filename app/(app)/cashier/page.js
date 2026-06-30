'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Plus, Minus, Trash2, ShoppingBag, Percent } from 'lucide-react';
import Card from '@/components/Card/Card';
import Button from '@/components/Button/Button';
import { products, formatCurrency } from '@/data';
import styles from './page.module.css';

export default function CashierPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [discount, setDiscount] = useState(0);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item
      ).filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountAmt = Math.round(subtotal * (discount / 100));
  const tax = Math.round((subtotal - discountAmt) * 0.11);
  const total = subtotal - discountAmt + tax;

  const handlePay = () => {
    router.push('/payment?total=' + total);
  };

  return (
    <div className={styles.page}>
      <div className={styles.left}>
        <div className={styles.searchWrap}>
          <Search size={18} className={styles.searchIcon} />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className={styles.grid}>
          {filtered.map((product) => (
            <button key={product.id} className={styles.productCard} onClick={() => addToCart(product)}>
              <div className={styles.productImage}>
                <ShoppingBag size={24} />
              </div>
              <div className={styles.productInfo}>
                <p className={styles.productName}>{product.name}</p>
                <p className={styles.productPrice}>{formatCurrency(product.price)}</p>
                <p className={styles.productStock}>Stock: {product.stock}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.right}>
        <Card title="Shopping Cart" subtitle={`${cart.length} items`}>
          <div className={styles.cartItems}>
            {cart.length === 0 ? (
              <div className={styles.emptyCart}>
                <ShoppingBag size={40} />
                <p>Cart is empty</p>
                <p className={styles.emptyHint}>Click products to add</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className={styles.cartItem}>
                  <div className={styles.cartItemInfo}>
                    <p className={styles.cartItemName}>{item.name}</p>
                    <p className={styles.cartItemPrice}>{formatCurrency(item.price)}</p>
                  </div>
                  <div className={styles.qtyControl}>
                    <button className={styles.qtyBtn} onClick={() => updateQty(item.id, -1)}>
                      <Minus size={14} />
                    </button>
                    <span className={styles.qty}>{item.qty}</span>
                    <button className={styles.qtyBtn} onClick={() => updateQty(item.id, 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className={styles.cartItemSubtotal}>
                    {formatCurrency(item.price * item.qty)}
                  </p>
                  <button className={styles.removeBtn} onClick={() => removeItem(item.id)}>
                    <Trash2 size={14} />
                  </button>
                </div>
              ))
            )}
          </div>
        </Card>

        <div className={styles.summary}>
          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className={styles.discountRow}>
            <span>Discount</span>
            <div className={styles.discountInput}>
              <Percent size={14} />
              <input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(Math.min(100, Math.max(0, Number(e.target.value))))}
                className={styles.discountField}
              />
            </div>
          </div>
          <div className={styles.summaryRow}>
            <span>Tax (11%)</span>
            <span>{formatCurrency(tax)}</span>
          </div>
          <div className={styles.totalRow}>
            <span>Total</span>
            <span className={styles.totalValue}>{formatCurrency(total)}</span>
          </div>
        </div>

        <Button
          fullWidth
          size="lg"
          disabled={cart.length === 0}
          onClick={handlePay}
        >
          Proceed to Payment
        </Button>
      </div>
    </div>
  );
}
