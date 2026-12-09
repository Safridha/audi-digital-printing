import { products } from "../data/products";

type Product = (typeof products)[number];

export function getProductOrderUrl(product: Product) {
  const message = [
    "Halo 2Audi, saya ingin memesan:",
    `Produk: ${product.title}`,
    `Kategori: ${product.category}`,
    `Harga tertera: ${product.price}`,
    `Ukuran: ${product.detail.ukuran}`,
    `Bahan: ${product.detail.bahan}`,
    `Waktu pengerjaan: ${product.detail.waktu}`,
    "",
    "Mohon info lebih lanjut untuk pemesanan.",
    "Jumlah:",
    "Ukuran/detail custom:",
  ].join("\n");

  return `https://wa.me/6282241823895?text=${encodeURIComponent(message)}`;
}
