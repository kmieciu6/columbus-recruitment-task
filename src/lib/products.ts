import { ColumbusRecruitmentData } from "@/types/products";

export async function getProductsPageData(): Promise<ColumbusRecruitmentData> {
    const apiUrl = process.env.COLUMBUS_API_URL;
    const apiKey = process.env.COLUMBUS_API_KEY;

    if (!apiUrl) {
        throw new Error("Missing COLUMBUS_API_URL");
    }

    if (!apiKey) {
        throw new Error("Missing COLUMBUS_API_KEY");
    }

    const response = await fetch(apiUrl, {
        headers: {"x-api-key": apiKey,
        }
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch products. Status: ${response.status}`);
    }

    return response.json();
}