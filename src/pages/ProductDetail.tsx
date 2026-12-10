import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { getProductOrderUrl } from "../utils/whatsapp";


export default function ProductDetail(){

  const {slug}=useParams();
  const navigate=useNavigate();

  const product=products.find(
    item=>item.slug===slug
  );

  useEffect(() => {
    if (!product) return;

    const title = `${product.title} | 2Audi Digital Printing`;
    const description = `Informasi ${product.title} untuk kebutuhan ${product.category}, termasuk harga dan spesifikasi produk.`;
    const canonicalUrl = `https://2audiprinting.my.id/produk/${product.slug}`;
    const metadata = [
      { selector: 'meta[name="description"]', attribute: "content", value: description },
      { selector: 'meta[property="og:title"]', attribute: "content", value: title },
      { selector: 'meta[property="og:description"]', attribute: "content", value: description },
      { selector: 'meta[property="og:url"]', attribute: "content", value: canonicalUrl },
      { selector: 'meta[name="twitter:title"]', attribute: "content", value: title },
      { selector: 'meta[name="twitter:description"]', attribute: "content", value: description },
      { selector: 'link[rel="canonical"]', attribute: "href", value: canonicalUrl },
    ];
    const previousTitle = document.title;
    const previousMetadata = metadata.map(({ selector, attribute, value }) => {
      const element = document.head.querySelector(selector);
      return {
        element,
        attribute,
        previousValue: element?.getAttribute(attribute) ?? null,
        value,
      };
    });

    document.title = title;
    previousMetadata.forEach(({ element, attribute, value }) => {
      element?.setAttribute(attribute, value);
    });

    return () => {
      document.title = previousTitle;
      previousMetadata.forEach(({ element, attribute, previousValue }) => {
        if (previousValue === null) {
          element?.removeAttribute(attribute);
        } else {
          element?.setAttribute(attribute, previousValue);
        }
      });
    };
  }, [product]);


  if(!product)
    return (
      <div className="p-10 text-center">
        Produk tidak ditemukan
      </div>
    );


  return(
    <section
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-gradient-to-b
        from-white
        via-blue-50/50
        to-white
        pt-32
        pb-12
        sm:pt-36
        lg:pt-40
      "
    >

      <div
        className="
          absolute
          -right-32
          top-20
          h-72
          w-72
          rounded-full
          bg-blue-400/20
          blur-3xl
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

        <div
          className="
            grid
            items-center
            gap-10
            lg:grid-cols-2
          "
        >


          {/* IMAGE */}

          <div
            className="
              rounded-3xl
              bg-white
              p-5
              shadow-xl
            "
          >

            <img
              src={product.image}
              alt={product.title}
              fetchPriority="high"
              decoding="async"
              className="
                h-72
                w-full
                object-contain
                sm:h-[430px]
              "
            />

          </div>




          {/* CONTENT */}

          <div>


            <p
              className="
                text-xs
                font-bold
                uppercase
                tracking-widest
                text-blue-600
              "
            >
              {product.category}
            </p>


            <h1
              className="
                mt-2
                text-3xl
                font-extrabold
                text-slate-900
                md:text-4xl
              "
            >
              {product.title}
            </h1>


            <p
              className="
                mt-4
                inline-flex
                max-w-full
                rounded-xl
                bg-blue-50
                px-4
                py-2
                text-2xl
                font-extrabold
                text-blue-700
                ring-1
                ring-blue-100
                md:text-3xl
              "
            >
              {product.price}
            </p>



            <div
              className="
                mt-6
                grid
                grid-cols-1
                gap-3
                sm:grid-cols-3
              "
            >

              <InfoBox
                title="Ukuran"
                value={product.detail.ukuran}
              />

              <InfoBox
                title="Bahan"
                value={product.detail.bahan}
              />

              <InfoBox
                title="Proses"
                value={product.detail.waktu}
              />

            </div>




            <div
              className="
                mt-7
                grid
                gap-6
                sm:grid-cols-2
              "
            >

              <ListInfo
                title="Spesifikasi"
                items={product.specifications}
              />

              <ListInfo
                title="Keunggulan"
                items={product.benefits}
              />

            </div>





            <div
              className="
                mt-8
                grid
                grid-cols-2
                gap-3
              "
            >

              <button
                onClick={()=>navigate("/#services")}
                className="
                  rounded-xl
                  border
                  border-blue-600
                  py-3
                  text-sm
                  font-semibold
                  text-blue-600
                  transition
                  hover:bg-blue-50
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-blue-700
                "
              >
                ← Kembali
              </button>



              <a
                href={getProductOrderUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex
                  items-center
                  justify-center
                  rounded-xl
                  bg-blue-600
                  py-3
                  text-sm
                  font-semibold
                  text-white
                  transition
                  hover:bg-blue-700
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-blue-700
                "
              >
                Pesan WhatsApp
              </a>


            </div>


          </div>


        </div>

      </div>


    </section>
  );
}




function InfoBox({
  title,
  value
}:{
  title:string;
  value:string;
}){

  return(
    <div
      className="
        rounded-xl
        bg-white
        p-3
        shadow-md
      "
    >

      <p className="text-[10px] text-slate-500">
        {title}
      </p>


      <p
        className="
          mt-1
          text-xs
          font-semibold
          text-slate-900
        "
      >
        {value}
      </p>


    </div>
  );
}




function ListInfo({
  title,
  items=[]
}:{
  title:string;
  items:string[];
}){

  return(
    <div>

      <h3
        className="
          text-sm
          font-bold
          text-slate-900
        "
      >
        {title}
      </h3>


      <ul
        className="
          mt-2
          space-y-1
          text-xs
          text-slate-600
        "
      >

        {
          items.map(item=>(
            <li key={item}>
              ✓ {item}
            </li>
          ))
        }

      </ul>


    </div>
  );
}