import { motion } from "framer-motion";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import Button from "../../components/ui/Button";

export default function HeroContent() {

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 0.6,
      }}
      className="
        w-full
        max-w-xl
        text-center
        lg:text-left
      "
    >

      <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm sm:text-sm">
        <span className="h-2 w-2 rounded-full bg-blue-600" />
        Partner cetak untuk bisnis &amp; event
      </p>

      <h1
        className="
          text-4xl
          font-extrabold
          leading-[1.08]
          tracking-tight
          text-slate-900
          sm:text-5xl
          lg:text-6xl
        "
      >
        Cetak berkualitas
        <br />
        untuk kebutuhan
        <span className="mt-1 block bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
          bisnis Anda.
        </span>
      </h1>


      <p
        className="
          mx-auto
          mt-5
          max-w-lg
          text-base
          leading-7
          text-slate-600
          lg:mx-0
        "
      >
        Dari spanduk dan MMT hingga kebutuhan promosi custom, kami bantu
        menyiapkan cetakan yang pas untuk brand, acara, dan usaha Anda.
      </p>



      <div
        className="
          mt-7
          flex
          flex-col
          justify-center
          gap-3
          sm:flex-row
          lg:justify-start
        "
      >

        <Button
          href="https://wa.me/6282241823895"
          target="_blank"
        >
          <span className="inline-flex items-center gap-2">
            <MessageCircle size={18} />
            Konsultasi via WhatsApp
          </span>
        </Button>


        <Button
          variant="outline"
          href="#services"
        >
          Lihat harga &amp; spesifikasi
          <ArrowUpRight className="ml-1" size={16} />
        </Button>

      </div>

      <div className="mt-7 flex flex-wrap justify-center gap-2 text-sm text-slate-600 lg:justify-start">
        {["Custom sesuai kebutuhan", "Bisa konsultasi desain", "Pengiriman ke seluruh Indonesia"].map((item) => (
          <span key={item} className="inline-flex items-center gap-1.5 rounded-full border border-blue-100/80 bg-white/75 px-3 py-1.5 shadow-sm">
            <Check size={15} className="text-blue-600" />
            {item}
          </span>
        ))}
      </div>

    </motion.div>
  );
}