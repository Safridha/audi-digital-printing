import { useState } from "react";

import {
  Swiper,
  SwiperSlide
} from "swiper/react";

import {
  Autoplay,
  Pagination,
  EffectFade
} from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";


import heroImage from "../../assets/images/hero/hero-tampilan.webp";
import promo17 from "../../assets/images/hero/17-an.webp";


export default function HeroImageSlider(){

  const images = [
    heroImage,
    promo17
  ];


  const [zoom,setZoom] = useState(false);



  return (

    <div
      className="
        flex
        w-full
        justify-center
        overflow-hidden
      "
    >

      <Swiper

        modules={[
          Autoplay,
          Pagination,
          EffectFade
        ]}

        autoplay={{
          delay:4000,
          disableOnInteraction:false
        }}

        pagination={{
          clickable:true
        }}

        effect="fade"

        loop

        className="
          w-full
          max-w-md
          sm:max-w-xl
        "

      >


        {
          images.map((img,index)=>(

            <SwiperSlide key={index}>


              <div
                className="
                  w-full
                  overflow-hidden
                  rounded-[28px]
                  bg-transparent
                "
              >


                <img

                  src={img}

                  alt="2Audi Digital Printing"
                  role="button"
                  tabIndex={0}
                  aria-pressed={zoom}
                  aria-label={zoom ? "Kembalikan ukuran visual" : "Perbesar visual"}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  decoding="async"

                  onClick={()=>setZoom(!zoom)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setZoom(!zoom);
                    }
                  }}

                  className={`
                    block
                    w-full
                    max-w-full
                    h-auto
                    rounded-[28px]
                    object-cover
                    transition
                    duration-500
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-blue-700

                    ${
                      zoom
                      ? "scale-105"
                      : ""
                    }
                  `}

                />


              </div>


            </SwiperSlide>

          ))
        }


      </Swiper>


    </div>

  );

}