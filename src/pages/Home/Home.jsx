
import Hero from "../../sections/Hero/Hero";
import About from "../../sections/About/About";
import Fish from "../../sections/Fish/Fish";

import GalleryPreview from "../../sections/GalleryPreview/GalleryPreview";

function Home() {
    return (
        <>
            <section id="home">
                <Hero />
            </section>

            <section id="about">
                <About />
            </section>

            <section id="fish">
                <Fish />
            </section>


            <section id="gallery">
                <GalleryPreview />
            </section>
        </>
    );
}

export default Home;
