
// ==========================================
// BETTA IMAGES
// ==========================================

import halfmoonBettaImage from "../assets/Optimized images/fish/varieties/halfmoon_result.webp";
import crowntailBettaImage from "../assets/Optimized images/fish/varieties/Crowntail_result.webp";

import bluePlakatImage from "../assets/Optimized images/fish/varieties/blue plakat_result.webp";
import redPlakatImage from "../assets/Optimized images/fish/varieties/red plakat_result.webp";
import whitePlakatImage from "../assets/Optimized images/fish/varieties/white plakat_result.webp";


// ==========================================
// GUPPY IMAGES
// ==========================================

import redGuppyImage from "../assets/Optimized images/fish/varieties/redguppy_result.webp";
import redTuxedoImage from "../assets/Optimized images/fish/varieties/redtuxedo_result.webp";
import redNeonImage from "../assets/Optimized images/fish/varieties/red neon_result.webp";
import greenCobraImage from "../assets/Optimized images/fish/varieties/greencobra_result.webp";
import yellowGuppyImage from "../assets/Optimized images/fish/varieties/yellow_result.webp";
import blueNeonImage from "../assets/Optimized images/fish/varieties/blue neon_result.webp";
import sunsetGuppyImage from "../assets/Optimized images/fish/varieties/sunset_result.webp";
import pinkTuxedoImage from "../assets/Optimized images/fish/varieties/pink tuxedo_result.webp";


// ==========================================
// MOLLY IMAGES
// ==========================================

import balloonMollyImage from "../assets/Optimized images/fish/varieties/balloon molly_result.webp";
import orangeMollyImage from "../assets/Optimized images/fish/varieties/orange molly_result.webp";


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
            name: "Halfmoon",
            image: halfmoonBettaImage,
            status: "Available",
            youtubeUrl: ""
        },
        {
            id: 2,
            name: "Crowntail",
            image: crowntailBettaImage,
            status: "Available",
            youtubeUrl: ""
        },
        {
            id: 3,
            name: "Blue Plakat",
            image: bluePlakatImage,
            status: "Available",
            youtubeUrl: ""
        },
        {
            id: 4,
            name: "White Plakat",
            image: whitePlakatImage,
            status: "Available",
            youtubeUrl: ""
        },
        {
            id: 5,
            name: "Red Plakat",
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
            name: "Red Tuxedo",
            image: redTuxedoImage,
            status: "Available",
            youtubeUrl: "https://youtu.be/7peJoI3B1qs?si=vGte9QlTu0BzN3Ec"
        },
        {
            id: 2,
            name: "Green Cobra",
            image: greenCobraImage,
            status: "Available",
            youtubeUrl: "https://youtu.be/UOFx8Ott7ko?si=XB4P8Gb89oAADAI-"
        },
        {
            id: 3,
            name: "Yellow",
            image: yellowGuppyImage,
            status: "Available",
            youtubeUrl: "https://youtu.be/mbtLTsLnvac?si=IrcjZ0stZ7layoxv"
        },
        {
            id: 4,
            name: "Blue Neon",
            image: blueNeonImage,
            status: "Available",
            youtubeUrl: "https://youtu.be/lojTXMZHUmU?si=nPT9yaHaVXeLk74w"
        },
        {
            id: 5,
            name: "Sunset",
            image: sunsetGuppyImage,
            status: "Available",
            youtubeUrl: "https://youtu.be/4xit8BN0vKY?si=XSlCs5m8CkMBmQJb"
        },
        {
            id: 6,
            name: "Red",
            image: redGuppyImage,
            status: "Available",
            youtubeUrl: "https://youtu.be/QVk5X6hITpY?si=2X-C-UinVO_Jqe0H"
        },
        {
            id: 7,
            name: "Pink Tuxedo",
            image: pinkTuxedoImage,
            status: "Available",
            youtubeUrl: "https://youtu.be/DLYA1TZTM4k?si=lX-hXpHdPtx-PRE0"
        },
        {
            id: 8,
            name: "Red Neon",
            image: redNeonImage,
            status: "Available",
            youtubeUrl: "https://youtu.be/cIVdUCQ87GQ?si=H-Mepqzgr8nSszcR"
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

    ],

};

export default fishVarieties;
