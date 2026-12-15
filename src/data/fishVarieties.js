
// ==========================================
// BETTA IMAGES
// ==========================================

import halfmoonBettaImage from "../assets/images/fish/varieties/halfmoon.png";
import crowntailBettaImage from "../assets/images/fish/varieties/crowntail.png";


import bluePlakatImage from "../assets/images/fish/varieties/blue plakat.png";
import redPlakatImage from "../assets/images/fish/varieties/red plakat.png";
import whitePlakatImage from "../assets/images/fish/varieties/white plakat.png";

// ==========================================
// GUPPY IMAGES
// ==========================================


import redGuppyImage from "../assets/images/fish/varieties/redguppy.png";
import redTuxedoImage from "../assets/images/fish/varieties/redtuxedo.png";
import greenCobraImage from "../assets/images/fish/varieties/greencobra.png";
import yellowGuppyImage from "../assets/images/fish/varieties/yellow.png";
import blueNeonImage from "../assets/images/fish/varieties/blue neon.png";
import sunsetGuppyImage from "../assets/images/fish/varieties/sunset.png";
import pinkTuxedoImage from "../assets/images/fish/varieties/pink tuxedo.png";

// ==========================================
// MOLLY IMAGES
// ==========================================

import balloonMollyImage from "../assets/images/fish/varieties/balloon molly.png";
import orangeMollyImage from "../assets/images/fish/varieties/orange molly.png";


// ==========================================
// FISH VARIETIES DATA
// ==========================================

const fishVarieties = {

    // ======================================
    // BETTA
    // ======================================

    betta: [
        {
            id: 1,
            name: "Halfmoon Betta",
            image: halfmoonBettaImage,
            status: "Available",
            youtubeUrl: ""
        },
        {
            id: 2,
            name: "Crowntail Betta",
            image: crowntailBettaImage,
            status: "Available",
            youtubeUrl: ""
        },

        {
            id: 3,
            name: "Blue Plakat Betta",
            image: bluePlakatImage,
            status: "Available",
            youtubeUrl: ""
        },
        {
            id: 4,
            name: "White Plakat Betta",
            image: whitePlakatImage,
            status: "Available",
            youtubeUrl: ""
        },
        {
            id: 5,
            name: "Red Plakat Betta",
            image: redPlakatImage,
            status: "Available",
            youtubeUrl: ""
        },
    ],


    // ======================================
    // GUPPY
    // ======================================

    guppy: [
        {
            id: 1,
            name: "Red Tuxedo Guppy",
            image: redTuxedoImage,
            status: "Available",
            youtubeUrl: "https://youtu.be/7peJoI3B1qs?si=vGte9QlTu0BzN3Ec"
        },
        {
            id: 2,
            name: "Green Cobra Guppy",
            image: greenCobraImage,
            status: "Available",
            youtubeUrl: "https://youtu.be/UOFx8Ott7ko?si=XB4P8Gb89oAADAI-"
        },
        {
            id: 3,
            name: "Yellow Guppy",
            image: yellowGuppyImage,
            status: "Available",
            youtubeUrl: "https://youtu.be/mbtLTsLnvac?si=IrcjZ0stZ7layoxv"
        },
        {
            id: 4,
            name: "Blue Neon Guppy",
            image: blueNeonImage,
            status: "Available",
            youtubeUrl: "https://youtu.be/lojTXMZHUmU?si=nPT9yaHaVXeLk74w"
        },
        {
            id: 5,
            name: "Sunset Guppy",
            image: sunsetGuppyImage,
            status: "Available",
            youtubeUrl: "https://youtu.be/4xit8BN0vKY?si=XSlCs5m8CkMBmQJb"
        },
        {
            id: 6,
            name: "Red Guppy",
            image: redGuppyImage,
            status: "Available",
            youtubeUrl: "https://youtu.be/DLYA1TZTM4k?si=fuc9gUfnL9N0O1Qi"
        },
        {
            id: 7,
            name: "Pink Tuxedo Guppy",
            image: pinkTuxedoImage,
            status: "Available",
            youtubeUrl: "https://youtu.be/DLYA1TZTM4k?si=lX-hXpHdPtx-PRE0"
        },
    ],


    // ======================================
    // MOLLY
    // ======================================

    molly: [
        {
            id: 1,
            name: "Balloon Molly",
            image: balloonMollyImage,
            status: "Available",
            youtubeUrl: ""
        },
        {
            id: 2,
            name: "Orange Molly",
            image: orangeMollyImage,
            status: "Available",
            youtubeUrl: ""
        },
    ],


    // ======================================
    // KOI
    // ======================================

    koi: [
        {
            id: 1,
            name: "Kohaku Koi",
            status: "Available",
            youtubeUrl: ""
        },
        {
            id: 2,
            name: "Showa Koi",
            status: "Available",
            youtubeUrl: ""
        },
        {
            id: 3,
            name: "Sanke Koi",
            status: "Available",
            youtubeUrl: ""
        },
    ],


    // ======================================
    // GOLDFISH
    // ======================================

    goldfish: [
        {
            id: 1,
            name: "Oranda Goldfish",
            status: "Available",
            youtubeUrl: ""
        },
        {
            id: 2,
            name: "Ranchu Goldfish",
            status: "Available",
            youtubeUrl: ""
        },
        {
            id: 3,
            name: "Ryukin Goldfish",
            status: "Available",
            youtubeUrl: ""
        },
    ],

};

export default fishVarieties;
