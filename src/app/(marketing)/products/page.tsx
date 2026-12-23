import { getProducts } from "@/experiences/products/catalog";
import ProductExplorer from "@/experiences/products/ProductExplorer";
import "@/experiences/services/services.css";
import "@/experiences/products/products.css";

export const metadata = {
  title: "Products",
  description: "Explore five BiTFORGE product concepts through sample network and cloud incidents. See how BitCore, BitCloud, BitAI, BitFlow and BitVault could work together.",
};

export default function Products() {
  return <ProductExplorer {...getProducts()}/>;
}
