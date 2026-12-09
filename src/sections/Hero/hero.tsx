import Container from "../../components/ui/Container";
import HeroContent from "./HeroContent";
import HeroImageSlider from "./HeroImageSlider";


export default function Hero(){

  return (

    <section
      id="home"
      className="
        isolate
        relative
        w-full
        overflow-hidden
        bg-gradient-to-br
        from-blue-50/80
        via-white
        to-slate-50
        pt-28
        pb-10
        sm:pt-32
        sm:pb-14
        lg:pt-36
        lg:pb-20
      "
    >

      <div
        className="
          pointer-events-none
          absolute
          -right-28
          top-10
          h-96
          w-96
          rounded-full
          bg-blue-400/15
          blur-3xl
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -bottom-40
          -left-40
          h-80
          w-80
          rounded-full
          bg-sky-300/15
          blur-3xl
        "
      />

      <Container>

        <div
          className="
            relative
            flex
            w-full
            flex-col
            gap-10
            lg:grid
            lg:grid-cols-[0.95fr_1.05fr]
            lg:items-center
            lg:gap-14
          "
        >

          <HeroContent />

          <HeroImageSlider />

        </div>

      </Container>


    </section>

  );
}