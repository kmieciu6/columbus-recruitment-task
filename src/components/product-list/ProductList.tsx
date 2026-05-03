import type { ColumbusRecruitmentData } from "@/types/products";
import { ProductCard } from '../product-card/ProductCard'
import styles from './product-list.module.css';

type ProductListProps = {
    products: ColumbusRecruitmentData["products"];
}

export function ProductList({ products }: ProductListProps) {

    return (
        <section className={styles.product_list}>
            <div>
                <h2>Products</h2>
            </div>

            <div className={styles.products}>
                {products.map((product) => (
                    <ProductCard key={product.articleNumber} product={product} />
                ))}
            </div>
        </section>
    )
}