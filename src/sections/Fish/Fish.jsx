
import "./Fish.css";
import Container from "../../components/ui/Container/Container";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import fishData from "../../data/fish";
import FishCard from "../../components/FishCard/FishCard";

function Fish() {
    return (
        <section id="fish-collection" className="fish">
            <Container>

                <SectionHeader
                    badge="OUR COLLECTION"
                    title="Explore Our Fish"
                    description="Discover our premium collection of freshwater ornamental fish, carefully bred for vibrant colours, excellent health and exceptional quality."
                    align="center"
                />

                <div className="fish-grid">
                    {fishData.map((fish) => (
                        <FishCard
                            key={fish.id}
                            fish={fish}
                        />
                    ))}
                </div>

            </Container>
        </section>
    );
}

export default Fish;
