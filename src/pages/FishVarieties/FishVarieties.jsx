
import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Search, X, ArrowLeft } from "lucide-react";

import "./FishVarieties.css";

import fishData from "../../data/fish";
import fishVarieties from "../../data/fishVarieties";

import FishVarietyCard from "../../components/FishVarietyCard/FishVarietyCard";
import Container from "../../components/ui/Container/Container";

function FishVarieties() {
    const { slug } = useParams();

    // Scroll to the top whenever a fish category page opens
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    const [searchOpen, setSearchOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const searchInputRef = useRef(null);

    const fish = fishData.find((item) => item.slug === slug);
    const varieties = fishVarieties[slug] || [];

    // Focus the search field when it opens
    useEffect(() => {
        if (searchOpen) {
            searchInputRef.current?.focus();
        }
    }, [searchOpen]);

    // Filter varieties using the search term
    const filteredVarieties = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        if (!query) return varieties;

        return varieties.filter((variety) => {
            const searchableText = [
                variety.name,
                variety.description,
                variety.scientificName,
                variety.type,
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();

            return searchableText.includes(query);
        });
    }, [varieties, searchTerm]);

    // Close search and reset the search term
    const closeSearch = () => {
        setSearchOpen(false);
        setSearchTerm("");
    };

    // Invalid category
    if (!fish) {
        return (
            <main className="fish-varieties-not-found">
                <Container>
                    <h1>Fish Not Found</h1>

                    <Link to="/#fish">
                        <ArrowLeft size={18} />
                        Back to Our Fish
                    </Link>
                </Container>
            </main>
        );
    }

    return (
        <main className="fish-varieties">
            <Container>

                {/* PAGE HEADER */}

                <section className="fish-varieties-header">

                    <div className="fish-varieties-heading">

                        <div className="fish-varieties-title">

                            <span className="fish-varieties-eyebrow">
                                PAL FISH FARM COLLECTION
                            </span>

                            <h1>{fish.name}</h1>



                        </div>

                        {/* SEARCH AND COUNT */}

                        <div className="fish-varieties-actions">

                            <div
                                className={`fish-varieties-search ${searchOpen ? "is-open" : ""
                                    }`}
                            >

                                {searchOpen ? (
                                    <>
                                        <Search
                                            className="search-icon"
                                            size={20}
                                        />

                                        <input
                                            ref={searchInputRef}
                                            type="search"
                                            placeholder={`Search ${fish.name} varieties...`}
                                            value={searchTerm}
                                            onChange={(e) =>
                                                setSearchTerm(e.target.value)
                                            }
                                            aria-label="Search fish varieties"
                                        />

                                        <button
                                            type="button"
                                            className="search-close"
                                            onClick={closeSearch}
                                            aria-label="Close search"
                                        >
                                            <X size={19} />
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        type="button"
                                        className="search-trigger"
                                        onClick={() => setSearchOpen(true)}
                                        aria-label="Open fish variety search"
                                    >
                                        <Search size={19} />
                                        <span>Search Varieties</span>
                                    </button>
                                )}

                            </div>

                            <div className="fish-varieties-count">
                                <strong>{varieties.length}</strong>
                                <span>Varieties</span>
                            </div>

                        </div>

                    </div>

                </section>


                {/* RESULTS INFORMATION */}

                <div className="fish-varieties-results">

                    <p aria-live="polite">
                        Showing <strong>{filteredVarieties.length}</strong>{" "}
                        of <strong>{varieties.length}</strong>{" "}
                        {fish.name.toLowerCase()} fish varieties
                    </p>

                </div>


                {/* VARIETY COLLECTION */}

                <section className="fish-varieties-list">

                    {filteredVarieties.length > 0 ? (

                        <div className="fish-varieties-grid">

                            {filteredVarieties.map((variety) => (
                                <FishVarietyCard
                                    key={variety.id}
                                    variety={variety}
                                />
                            ))}

                        </div>

                    ) : (

                        <div className="fish-varieties-empty">

                            <div className="fish-varieties-empty-icon">
                                <Search size={28} />
                            </div>

                            <h2>No varieties found</h2>

                            <p>
                                We couldn't find any{" "}
                                {fish.name.toLowerCase()} varieties matching
                                your search.
                            </p>



                        </div>

                    )}

                </section>

            </Container>
        </main>
    );
}

export default FishVarieties;
