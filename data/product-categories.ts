/**
 * Star Hi Herbs - Product Categories Data Repository
 *
 * This file serves as the central source of truth for all product categories content.
 * All product categories-related components should fetch data from here.
 *
 * Data structures are designed to be easily migrated to a database in the future.
 */
import { BaseEntity } from './index';

/**
 * FAQ Item Structure
 */
export interface FAQ {
    question: string;
    answer: string;
}

/**
 * Product Category
 */
export interface ProductCategory extends BaseEntity {
    slug: string;
    name: string;
    description: string;       // Short summary for cards
    longDescription?: string;   // Detailed content for category landing pages
    faqs?: FAQ[];               // Structured data for accordion components
    image: string;
    heroImage?: string;
    homepageImage?: string;
    count?: number;
    // products?: Product[]; 
}

/**
 * Product Categories Data
 */
export const productCategories: ProductCategory[] = [
    {
        id: 'standardized-extracts',
        slug: 'standardized-extracts',
        name: 'Standardized Herbal Extracts',
        description: 'Premium extracts with standardized active compounds for consistent potency and efficacy.',
        longDescription: 'Our standardized herbal extracts represent the pinnacle of botanical science. By utilizing advanced HPLC and UV-VIS testing, we guarantee the exact concentration of active marker compounds in every batch. This ensure that manufacturers receive a consistent product that delivers predictable therapeutic results, regardless of seasonal variations in raw herb harvests.',
        faqs: [
            {
                question: "What is the benefit of standardized extracts over whole herb powders?",
                answer: "Standardized extracts guarantee a specific percentage of active ingredients (like 5% Withanolides in Ashwagandha), ensuring consistent potency that whole powders cannot provide."
            },
            {
                question: "What testing protocols do you follow?",
                answer: "Each batch undergoes rigorous testing for heavy metals, microbial content, and active compound verification via HPLC/GC-MS."
            }
        ],
        image: 'https://ik.imagekit.io/pon54xoks/images/standardized-extract.jpg',
        heroImage: 'https://ik.imagekit.io/pon54xoks/images/hero/standardized-herbal-extracts.jpeg',
        homepageImage: 'https://ik.imagekit.io/pon54xoks/images/standardized-extract.jpg',
        count: 45,
    },
    {
        id: 'organic-extracts',
        slug: 'organic-extracts',
        name: 'Organic Extracts',
        description: 'Certified organic herbs processed without chemicals, maintaining natural goodness.',
        longDescription: 'Star Hi Herbs provides NOP/NPOP certified organic extracts for brands committed to clean-label products. Our organic line is processed using sustainable methods and green solvents (typically water or organic ethanol), ensuring that no synthetic chemical residues remain in the final ingredient. We maintain 100% traceability back to the organic farm source.',
        faqs: [
            {
                question: "Are your organic extracts USDA certified?",
                answer: "Yes, our organic products comply with NOP (National Organic Program) and NPOP standards, suitable for international markets."
            },
            {
                question: "Do you use chemical solvents in organic extraction?",
                answer: "No, we only use organic-certified solvents like water or organic ethanol to maintain the integrity of the certification."
            }
        ],
        image: 'https://ik.imagekit.io/pon54xoks/images/organic-extract-1.jpg',
        heroImage: 'https://ik.imagekit.io/pon54xoks/images/hero/organic-herbal-extract.jpeg',
        homepageImage: 'https://ik.imagekit.io/pon54xoks/images/organic-extract-1.jpg',
        count: 32,
    },
    {
        id: 'branded-ingredients',
        slug: 'branded-ingredients',
        name: 'Branded Ingredients',
        description: 'Proprietary formulations with clinical backing',
        longDescription: 'Our branded ingredients are the result of intensive R&D and clinical validation. These are not just generic extracts; they are unique formulations designed to solve specific health challenges. With documented bioavailability studies and safety profiles, these ingredients provide our partners with a competitive edge and strong marketing claims.',
        faqs: [
            {
                question: "What makes branded ingredients different?",
                answer: "Branded ingredients are often backed by clinical trials, proprietary extraction methods, and specific health claim authorizations."
            },
            {
                question: "Can I use your branded names on my packaging?",
                answer: "Yes, our partners are encouraged to use our trademarked ingredient brands on their labels to build consumer trust."
            }
        ],
        image: 'https://ik.imagekit.io/pon54xoks/images/branded-ingredients-1.jpg',
        heroImage: 'https://ik.imagekit.io/pon54xoks/images/hero/branded-ingredients.jpeg',
        homepageImage: 'https://ik.imagekit.io/pon54xoks/images/branded-ingredients-1.jpg',
        count: 18,
    },
    {
        id: 'probiotics',
        slug: 'probiotics',
        name: 'Probiotics',
        description: 'Shelf-stable probiotic strains for gut health',
        longDescription: 'We offer a range of high-stability probiotic strains designed for the modern supplement market. Unlike traditional probiotics that require refrigeration, our strains are selected for their ability to survive the manufacturing process and remain viable at room temperature. We provide various CFU counts to meet your formulation potency targets.',
        faqs: [
            {
                question: "Are your probiotics shelf-stable?",
                answer: "Yes, we utilize specialized micro-encapsulation and strain selection to ensure stability at room temperature."
            },
            {
                question: "What is the typical CFU count provided?",
                answer: "We offer concentrations ranging from 1 Billion to 100 Billion CFU/gram depending on the strain and your requirements."
            }
        ],
        image: 'https://ik.imagekit.io/pon54xoks/images/probiotics-1.jpg',
        heroImage: 'https://ik.imagekit.io/pon54xoks/images/hero/probiotics.jpeg',
        homepageImage: 'https://ik.imagekit.io/pon54xoks/images/probiotics-1.jpg',
        count: 12,
    },
    {
        id: 'vitamins-minerals',
        slug: 'vitamins-minerals',
        name: 'Vitamins & Minerals',
        description: 'Essential nutrients for optimal health',
        longDescription: 'Our Vitamins and Minerals portfolio includes high-bioavailability forms of essential nutrients. From chelated minerals for better absorption to fat-soluble vitamins in beadlet form, we provide the foundational ingredients necessary for daily wellness products, multivitamins, and fortified functional foods.',
        faqs: [
            {
                question: "Do you offer chelated minerals?",
                answer: "Yes, we offer various chelated forms (like Bisglycinates) which provide superior absorption and are gentler on the stomach."
            },
            {
                question: "Are these suitable for vegan formulations?",
                answer: "The majority of our vitamins and minerals are vegan-friendly; please check the specific product COA for confirmation."
            }
        ],
        image: 'https://ik.imagekit.io/pon54xoks/images/vitamins-minerals-1.jpg',
        heroImage: 'https://ik.imagekit.io/pon54xoks/images/hero/vitamins-minerals.jpeg',
        homepageImage: 'https://ik.imagekit.io/pon54xoks/images/vitamins-minerals-1.jpg',
        count: 24,
    },
    {
        id: 'bulk-formulations',
        slug: 'bulk-formulations',
        name: 'Bulk Formulations',
        description: 'Custom formulations for specific needs',
        longDescription: 'Simplify your supply chain with our bulk formulation services. We can create custom premixes, granulated blends, or drum-to-hopper formulations based on your specific recipe. This reduces your raw material handling, testing costs, and manufacturing time, allowing you to focus on branding and distribution.',
        faqs: [
            {
                question: "Can you match a custom formula?",
                answer: "Yes, our R&D team can work with your specifications to create a custom blend or premix."
            },
            {
                question: "What is the minimum order quantity for custom blends?",
                answer: "MOQs vary based on the complexity of the ingredients, typically starting from 100kg to 500kg."
            }
        ],
        image: 'https://ik.imagekit.io/pon54xoks/images/bulk-formulations-2.jpeg',
        heroImage: 'https://ik.imagekit.io/pon54xoks/images/hero/bulk-formulations.jpeg',
        homepageImage: 'https://ik.imagekit.io/pon54xoks/images/bulk-formulations-2.jpeg',
        count: 10,
    },
];