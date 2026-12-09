import halfmoonBettaImage from "../assets/images/fish/varieties/halfmoon-betta.jpg";
import crowntailBettaImage from "../assets/images/fish/varieties/crowntail-betta.jpg";
import plakatBettaImage from "../assets/images/fish/varieties/plakat-betta.jpg";

const fishVarieties = {
    betta: [
        {
            id: 1,
            name: "Halfmoon Betta",
            image: halfmoonBettaImage,
            status: "Available",
        },
        {
            id: 2,
            name: "Crowntail Betta",
            image: crowntailBettaImage,
            status: "Available",
        },
        {
            id: 3,
            name: "Red Plakat Betta",
            image: plakatBettaImage,
            status: "Available",
        },

        {
            id: 4,
            name: "Blue Plakat Betta",
            image: plakatBettaImage,
            status: "Available",
        },
        {
            id: 5,
            name: "White Plakat Betta",
            image: plakatBettaImage,
            status: "Available",
        },
    ],

    guppy: [
        {
            id: 1,
            name: "Full Red Guppy",
            status: "Available",
        },
        {
            id: 2,
            name: "Blue Moscow Guppy",
            status: "Available",
        },
        {
            id: 3,
            name: "Cobra Guppy",
            status: "Available",
        },
    ],

    koi: [
        {
            id: 1,
            name: "Kohaku Koi",
            status: "Available",
        },
        {
            id: 2,
            name: "Showa Koi",
            status: "Available",
        },
        {
            id: 3,
            name: "Sanke Koi",
            status: "Available",
        },
    ],

    goldfish: [
        {
            id: 1,
            name: "Oranda Goldfish",
            status: "Available",
        },
        {
            id: 2,
            name: "Ranchu Goldfish",
            status: "Available",
        },
        {
            id: 3,
            name: "Ryukin Goldfish",
            status: "Available",
        },
    ],
};

export default fishVarieties;