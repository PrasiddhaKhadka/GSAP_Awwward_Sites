import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap";

const HeroSection = () => {
    useGSAP(() => {
        // Your GSAP animations here
        const titleSplit = SplitText.create(".hero-title",
            {
                type:"chars"
            }
        )
        const tl = gsap.timeline();

        tl.to('.hero-content',{
            opacity:1,
            // BY DEFAULT, GSAP ANIMATIONS HAVE A DURATION OF 0.5 SECONDS, SO YOU CAN OMIT THE DURATION PROPERTY IF YOU WANT TO USE THE DEFAULT VALUE.
            // duration:0.5,
            y:0,
            ease:"power2.inOut"
        })
        .to('.hero-text-scroll',{
            // duration:1,
            clipPath:"polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
            ease:'circ.out'

        },"-=0.5")
        .from(titleSplit.chars,{
            yPercent:100,
            stagger:0.02,
            ease:"power2.inOut"
        },"-0.5")


        // SECOND TIMELINE
        const heroTl = gsap.timeline({
            scrollTrigger:{
                trigger:'.hero-container',
                start:'1% top',
                end:"bottom top",
                scrub:true,
                markers:true
            }
        })

        heroTl.to('.hero-container',{
            rotate:7,
            scale:0.9,
            yPercent:30,
            ease:"power1.inOut"
        })

    }, []);

    return (
        <section className>
            <div className="hero-container">
                 <img
                    src="/images/static-img.png"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 object-auto scale-100 md:scale-150"
                />

            <div className="hero-content opacity-0">
                <div className="overflow-hidden">
                    <h1 className="hero-title"> Freaking Delicious..</h1>
                </div>

                <div style={{
                    clipPath:"polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
                }} className="hero-text-scroll">

                    <div className="hero-subtitle">
                        <h1>Protein + Caffine</h1>
                    </div>
                </div>

                <h2>
                    Live life to the fullest  with SPYLT: Shatter boredom and embrace
                    your inner kid with every deliciously smooth chug.
                </h2>

                <div className="hero-button">
                    <p>Chug a SPYLT</p>
                </div>
            </div>
            </div>
        </section>
    )

}

export default HeroSection;