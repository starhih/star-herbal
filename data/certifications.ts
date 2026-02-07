/**
 * Star Hi Herbs - Certifications Data Repository
 *
 * This file serves as the central source of truth for all certifications content.
 * All certifications-related components should fetch data from here.
 *
 * Data structures are designed to be easily migrated to a database in the future.
 */

import { BaseEntity } from './index';

/**
 * Certification
 */
export interface Certification extends BaseEntity {
    name: string;
    description: string;
    image: string;
}


/**
 * Certifications Data
 */
export const certifications: Certification[] = [
    {
        id: 1,
        name: 'ISO 9001:2015',
        description: 'Quality Management System',
        image: 'https://ik.imagekit.io/pon54xoks/images/certifications/iso.png',
    },
    {
        id: 2,
        name: 'FSSC 22000',
        description: 'Food Safety Management',
        image: 'https://ik.imagekit.io/pon54xoks/images/certifications/fssc.png',
    },
    {
        id: 4,
        name: 'USDA Organic Certified',
        description: 'USDA Organic Standards',
        image: 'https://ik.imagekit.io/pon54xoks/images/certifications/usda-organic.jpg',
    },
    {
        id: 5,
        name: 'WHO GMP Certified',
        description: 'Meets WHO GMP Standards',
        image: 'https://ik.imagekit.io/pon54xoks/images/certifications/who-gmp.jpg',
    },
    {
        id: 13,
        name: 'EU Organic Certified',
        description: 'Meets EU Organic Standards',
        image: 'https://ik.imagekit.io/pon54xoks/images/certifications/eu-organic.jpg',
    },
    {
        id: 6,
        name: 'Kosher Certified',
        description: 'Meets Kosher Requirements',
        image: 'https://ik.imagekit.io/pon54xoks/images/certifications/kosher.jpg',
    },
    {
        id: 7,
        name: 'Halal Certified',
        description: 'Meets Halal Requirements',
        image: 'https://ik.imagekit.io/pon54xoks/images/certifications/halal-1.jpg',
    },
    {
        id: 3,
        name: 'Organic India Certified',
        description: 'Organic Certification',
        image: 'https://ik.imagekit.io/pon54xoks/images/certifications/organic.jpg',
    },
    {
        id: 8,
        name: 'DSIR Certified',
        description: 'Meets DSIR Requirements',
        image: 'https://ik.imagekit.io/pon54xoks/images/certifications/dsir.jpg',
    },
    {
        id: 9,
        name: 'GMP Certified',
        description: 'Good Manufacturing Practices',
        image: 'https://ik.imagekit.io/pon54xoks/images/certifications/gmp.jpg',
    },
    {
        id: 10,
        name: 'FSSAI Certified',
        description: 'Meets FSSAI Requirements',
        image: 'https://ik.imagekit.io/pon54xoks/images/certifications/fssai.jpg',
    },
    {
        id: 11,
        name: 'Shefexil Certified',
        description: 'Verified Shefexil Products',
        image: 'https://ik.imagekit.io/pon54xoks/images/certifications/shefexil.jpg',
    },
    {
        id: 12,
        name: 'Spice Board of India Certified',
        description: 'Meets Spice Board of India Requirements',
        image: 'https://ik.imagekit.io/pon54xoks/images/certifications/spice.jpg',
    },
];