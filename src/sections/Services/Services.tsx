import { Link } from "react-router-dom";
import { products } from "../../data/products";
import { getProductOrderUrl } from "../../utils/whatsapp";


export default function Services() {

  return (

    <section
      id="services"
      className="
        relative
        overflow-hidden
        scroll-mt-24
        bg-gradient-to-b
        from-white
        via-blue-50/40
        to-white
        py-16
        sm:py-20
        lg:py-24
      "
    >


      {/* BACKGROUND */}

      <div
        className="
          absolute
          -right-32
          top-0
          h-80
          w-80
          rounded-full
          bg-blue-400/20
          blur-3xl
        "
      />


      <div
        className="
          absolute
          -left-32
          bottom-0
          h-72
          w-72
          rounded-full
          bg-cyan-300/20
          blur-3xl
        "
      />


      <div
        className="
          absolute
          inset-0
          opacity-[0.08]
          bg-[radial-gradient(circle,#2563eb_1px,transparent_1px)]
          bg-[size:28px_28px]
        "
      />





      <div
        className="
          relative
          mx-auto
          max-w-7xl
          px-5
          sm:px-6
        "
      >



        {/* HEADER */}

        <div
          className="
            mx-auto
            max-w-3xl
            text-center
          "
        >

          <p
            className="
              text-xs
              font-bold
              uppercase
              tracking-[0.25em]
              text-blue-600
            "
          >
            Layanan Kami
          </p>



          <h2
            className="
              mt-3
              text-3xl
              leading-tight
              font-extrabold
              text-slate-900
              md:text-4xl
            "
          >

            Solusi Cetak Untuk{" "}

            <span className="text-blue-600">
              Semua Kebutuhan
            </span>

          </h2>



          <p
            className="
              mx-auto
              mt-4
              max-w-xl
              text-sm
              leading-6
              text-slate-600
            "
          >
            Digital printing berkualitas untuk kebutuhan bisnis,
            event, promosi, dan personal.
          </p>


        </div>






        {/* PRODUCT CARD */}

        <div
          className="
            mt-10
            grid
            grid-cols-2
            gap-3
            sm:gap-5
            sm:grid-cols-3
            lg:grid-cols-4
            xl:grid-cols-5
          "
        >



          {
            products.map((item)=>(


              <div
                key={item.slug}
                className="
                  flex
                  h-full
                  flex-col
                  overflow-hidden
                  rounded-2xl
                  bg-white
                  ring-1
                  ring-slate-200/80
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-xl
                  hover:shadow-blue-900/10
                "
              >




                {/* CLICK AREA DETAIL */}

                <Link
                  to={`/produk/${item.slug}`}
                  className="
                    flex
                    flex-1
                    flex-col
                    group
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-blue-700
                  "
                >



                  {/* IMAGE */}

                  <div
                    className="
                      flex
                      h-36
                      items-center
                      justify-center
                      overflow-hidden
                      bg-slate-50
                      p-4
                      sm:h-44
                    "
                  >

                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="
                        h-full
                        w-full
                        object-contain
                        transition
                        duration-500
                        group-hover:scale-105
                      "
                    />

                  </div>





                  {/* CONTENT */}

                  <div
                    className="
                      p-3
                      flex
                      flex-1
                      flex-col
                      sm:p-4
                    "
                  >


                    <h3
                      className="
                        min-h-10
                        line-clamp-2
                        text-xs
                        font-bold
                        text-slate-900
                        sm:text-sm
                      "
                    >
                      {item.title}
                    </h3>



                    <p
                      className="
                        mt-2
                        w-fit
                        max-w-full
                        rounded-lg
                        bg-blue-50
                        px-2.5
                        py-1.5
                        text-xs
                        font-extrabold
                        text-blue-700
                        ring-1
                        ring-blue-100
                        sm:text-sm
                      "
                    >
                      {item.price}
                    </p>

                    <div className="mt-3 min-h-[3.5rem] space-y-1 border-t border-slate-100 pt-2 text-[11px] leading-4 text-slate-600 sm:text-xs">
                      <p className="line-clamp-2">
                        <span className="font-semibold text-slate-700">Ukuran:</span>{" "}
                        {item.detail.ukuran}
                      </p>
                      <p className="line-clamp-2">
                        <span className="font-semibold text-slate-700">Bahan:</span>{" "}
                        {item.detail.bahan}
                      </p>
                    </div>

                    {/* DETAIL BUTTON */}

                    <div
                      className="
                        mt-auto
                        rounded-xl
                        bg-blue-600
                        py-2
                        text-center
                        text-xs
                        font-semibold
                        text-white
                        transition
                        group-hover:bg-blue-700
                      "
                    >
                      Lihat detail
                    </div>


                  </div>



                </Link>







                {/* WHATSAPP BUTTON */}

                <div
                  className="
                      px-3
                      sm:px-4
                    pb-4
                  "
                >

                  <a
                    href={getProductOrderUrl(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Pesan ${item.title} via WhatsApp`}
                    className="
                      block
                      rounded-xl
                      border
                      border-blue-600
                      py-2
                      text-center
                      text-xs
                      font-semibold
                      text-blue-600
                      transition
                      hover:bg-blue-50
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-blue-700
                    "
                  >
                    Pesan via WA
                  </a>


                </div>



              </div>


            ))
          }



        </div>



      </div>


    </section>

  );

}