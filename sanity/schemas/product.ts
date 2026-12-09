import { defineField, defineType } from "sanity";

export const product = defineType({
  name: "product",
  title: "Produk",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Nama produk",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL produk",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Kategori",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "badge",
      title: "Label",
      type: "string",
    }),
    defineField({
      name: "price",
      title: "Harga yang ditampilkan",
      type: "string",
      description: "Teks harga, misalnya 'Mulai Rp17.500/meter'.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Foto produk",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "detail",
      title: "Detail produk",
      type: "object",
      fields: [
        defineField({ name: "ukuran", title: "Ukuran", type: "string" }),
        defineField({ name: "bahan", title: "Bahan", type: "string" }),
        defineField({ name: "waktu", title: "Waktu", type: "string" }),
      ],
    }),
    defineField({
      name: "specifications",
      title: "Spesifikasi",
      type: "array",
      of: [defineField({ type: "string" })],
    }),
    defineField({
      name: "benefits",
      title: "Keunggulan",
      type: "array",
      of: [defineField({ type: "string" })],
    }),
    defineField({
      name: "sortOrder",
      title: "Urutan tampil",
      type: "number",
      description: "Angka lebih kecil tampil lebih dahulu.",
      validation: (rule) => rule.integer(),
    }),
    defineField({
      name: "active",
      title: "Tampilkan di website",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "image" },
  },
});
