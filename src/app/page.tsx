import { getProductsPageData } from "@/lib/products";
import styles from "./page.module.css";
import Header from "@/components/header/Header";
import { ProductList } from "@/components/product-list/ProductList";
import {CartProvider} from "@/components/cart-provider/CartProvider";

export default async function Home() {
    const data = await getProductsPageData();

    return (
        <CartProvider>
            <Header logo={data.logo} />

            <main className={styles.page}>
                <div className={styles.container}>
                    <h1>
                        {data.title}
                    </h1>

                    <ProductList products={data.products} />
                </div>
            </main>
        </CartProvider>
    );
}