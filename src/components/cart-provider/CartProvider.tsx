'use client'

import {createContext, ReactNode, useContext, useState} from "react";

type CartItems = Record<string, number>;

type CartContextValue ={
    items: CartItems;
    totalItems: number;
    addItem: (articleNumber: string) => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null)

type CartProviderProps = {
    children: ReactNode
}

function fakeAddToCartRequest() {
    return new Promise<void>(resolve => {
        setTimeout(() => {
            resolve();
        }, 500)
    })
}

export function CartProvider({ children }: CartProviderProps) {
    const [items, setItem] = useState<CartItems>({})

    const totalItems = Object.values(items).reduce(
        (sum, quantity) => {
        return sum + quantity;
    }, 0)

    async function addItem(articleNumber: string) {
        await fakeAddToCartRequest();

        setItem((currentItems) => {
            return {
                ...currentItems,
                [articleNumber]: (currentItems[articleNumber] ?? 0) + 1,
            };
        });
    }

    return (
        <CartContext.Provider value={{ items, totalItems, addItem }}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext)

    if (!context) {
        throw new Error("useCart must be used inside CartProvider");
    }

    return context;
}