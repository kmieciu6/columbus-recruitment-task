'use client'

import styles from './product-image.module.css'
import {useState} from "react";

type ProductImageProps = {
    src?: string | null;
    alt: string;
}

export function ProductImage({src, alt}: ProductImageProps) {
    const imageSrc = src?.trim();
    const [hasError, setHasError] = useState(false);

    if (!imageSrc || hasError) {
        return (
            <div className={styles.placeholder} role="img" aria-label={alt}>
                <span>No image available</span>
            </div>
        )
    }
    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={imageSrc}
            alt={alt}
            className={styles.image}
            loading="eager"
            onError={() => setHasError(true)}
        />
    )
}