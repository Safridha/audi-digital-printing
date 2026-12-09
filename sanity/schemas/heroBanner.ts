import { defineField, defineType } from "sanity";

export const heroBanner = defineType({
  name: "heroBanner",
  title: "Banner beranda",
  type: "document",
  fields: [
    defineField({
      name: "image",
      title: "Gambar banner",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "altText",
      title: "Teks alternatif",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "order",
      title: "Urutan tampil",
      type: "number",
      description: "Angka lebih kecil tampil lebih dahulu.",
      validation: (rule) => rule.integer(),
    }),
    defineField({
      name: "active",
      title: "Tampilkan di beranda",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: "altText", media: "image" },
  },
});
