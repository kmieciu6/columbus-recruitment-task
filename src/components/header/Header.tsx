'use client'

import styles from './header.module.css';
import Image from "next/image";
import type { Image as ColumbusImage } from "@/types/products";
import { useCart } from "@/components/cart-provider/CartProvider";


type HeaderProps = {
    logo: ColumbusImage;
};

export default function Header({ logo }: HeaderProps)  {
    const { totalItems } = useCart()

    return (
        <header className={styles.header}>
            <div className={styles.content}>
                <Image
                    src={logo.url}
                    alt={logo.altText}
                    height={60}
                    width={160}
                    priority
                />

                <button
                    className={styles.button}
                    onClick={() => {console.log('clicked')}}
                    aria-label="Open cart"
                >
                    <Image
                        src="/shopping-cart-2.svg"
                        alt="Logo"
                        className={styles.cart}
                        height={40}
                        width={40}
                    />

                    {totalItems > 0 && (
                        <span className={styles.badge}>
                            {totalItems}
                        </span>
                    )}
                </button>
            </div>
        </header>
    )
}
