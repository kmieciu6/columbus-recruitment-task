'use client'

import type { Product } from "@/types/products";
import styles from './product-card.module.css';
import { ProductImage } from "@/components/product-image/ProductImage";
import { useCart } from "@/components/cart-provider/CartProvider";
import { useState } from "react";
import Image from "next/image";

type ProductCardProps = {
    product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCart()
    const [isAdding, setIsAdding] = useState(false);

    const discountedPrice = product.promotion
        ? product.price - product.price * (product.promotion.percentage / 100)
        : null;

    async function handleAddToCart() {
        setIsAdding(true);

        try {
            await addItem(product.articleNumber)
        } finally {
            setIsAdding(false);
        }
    }

    return (
        <article className={styles.card}>
            {/*<pre style={{ whiteSpace: "pre-wrap" }}>*/}
            {/*    {JSON.stringify(product, null, 2)}*/}
            {/*</pre>*/}
            <ProductImage
                src={product.image.url}
                alt={product.image.altText || product.title}
            />
            <h3>{product.title}</h3>
            <p>{product.description}</p>
            <p>{product.brandName}</p>

            <div className={styles.price}>

                {product.promotion && discountedPrice ? (
                    <>
                        <s>{product.price.toFixed(2)} zł</s>
                        <strong className={styles.discount_price}>{discountedPrice.toFixed(2)} zł</strong>
                        <span>{product.promotion.name}</span>
                    </>
                ) : (
                    <strong>{product.price.toFixed(2)} zł</strong>
                )}

                <button
                    type="button"
                    onClick={handleAddToCart
                }
                    disabled={isAdding}
                >
                    <Image
                        src="/shopping-cart.svg"
                        alt="cart"
                        height={30}
                        width={30}
                    />
                    {isAdding ? 'Adding...' : 'Add to cart'}
                </button>
            </div>
        </article>
    )
}