import { createContext, useContext, useState, useMemo, useCallback } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
    const [items, setItems] = useState([])

    const addItem = useCallback((product, qty = 1) => {
        setItems((prev) => {
            const found = prev.find((i) => i.id === product.id)
            if (found) {
                return prev.map((i) =>
                    i.id === product.id ? { ...i, qty: i.qty + qty } : i
                )
            }
            return [...prev, { ...product, qty }]
        })
    }, [])

    const removeItem = useCallback((id) => {
        setItems((prev) => prev.filter((i) => i.id !== id))
    }, [])

    const updateQty = useCallback((id, qty) => {
        setItems((prev) =>
            qty <= 0
                ? prev.filter((i) => i.id !== id)
                : prev.map((i) => (i.id === id ? { ...i, qty } : i))
        )
    }, [])

    const clear = useCallback(() => setItems([]), [])

    const { count, subtotal } = useMemo(() => {
        const count = items.reduce((s, i) => s + i.qty, 0)
        const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0)
        return { count, subtotal }
    }, [items])

    return (
        <CartContext.Provider
            value={{ items, addItem, removeItem, updateQty, clear, count, subtotal }}
        >
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const ctx = useContext(CartContext)
    if (!ctx) throw new Error('useCart must be used within CartProvider')
    return ctx
}
