import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
    slug: 'products',
    admin: {
        useAsTitle: 'name',
    },
    access: {
        read: () => true,
    },
    fields: [
        {
            name: 'name',
            type: 'text',
            required: true,
        },
        {
            name: 'slug',
            type: 'text',
            required: true,
            unique: true,
            admin: {
                position: 'sidebar',
            },
        },
        {
            name: 'productType',
            type: 'select',
            defaultValue: 'standard',
            options: [
                { label: 'Standard', value: 'standard' },
                { label: 'Branded', value: 'branded' },
                { label: 'Vitamin & Mineral', value: 'vitamin-mineral' },
            ],
            admin: {
                position: 'sidebar',
            },
        },
        {
            name: 'category',
            type: 'relationship',
            relationTo: 'categories',
            required: true,
        },
        {
            name: 'standardization',
            type: 'text',
        },
        {
            name: 'latinName',
            type: 'text',
        },
        {
            name: 'plantPart',
            type: 'text',
        },
        {
            name: 'image',
            type: 'upload',
            relationTo: 'media',
        },
        {
            name: 'imageUrl',
            type: 'text',
        },
        {
            name: 'gallery',
            type: 'array',
            fields: [
                {
                    name: 'image',
                    type: 'upload',
                    relationTo: 'media',
                },
                {
                    name: 'imageUrl',
                    type: 'text',
                },
            ],
        },
        {
            name: 'certifications',
            type: 'relationship',
            relationTo: 'certifications',
            hasMany: true,
        },
        {
            name: 'shortDescription',
            type: 'textarea',
        },
        {
            name: 'description',
            type: 'richText',
        },
        {
            name: 'benefits',
            type: 'array',
            fields: [
                {
                    name: 'benefit',
                    type: 'text',
                },
            ],
        },
        {
            name: 'specifications',
            type: 'group',
            fields: [
                { name: 'appearance', type: 'text' },
                { name: 'solubility', type: 'text' },
                { name: 'particleSize', type: 'text' },
                { name: 'heavyMetals', type: 'text' },
                { name: 'shelfLife', type: 'text' },
                { name: 'storage', type: 'text' },
                { name: 'activeCompounds', type: 'text' },
                { name: 'testing', type: 'text' },
            ],
        },
        {
            name: 'applications',
            type: 'array',
            fields: [
                {
                    name: 'application',
                    type: 'text',
                },
                {
                    name: 'image',
                    type: 'upload',
                    relationTo: 'media',
                },
                {
                    name: 'imageUrl',
                    type: 'text',
                },
            ],
        },
        {
            name: 'research',
            type: 'richText',
        },
        {
            name: 'featured',
            type: 'checkbox',
            defaultValue: false,
        },
        // Sections from products.ts
        {
            name: 'supplierInfo',
            type: 'group',
            fields: [
                {
                    name: 'points',
                    type: 'array',
                    fields: [{ name: 'point', type: 'text' }],
                },
            ],
        },
        {
            name: 'productionDetails',
            type: 'group',
            fields: [
                { name: 'description', type: 'textarea' },
                { name: 'image', type: 'upload', relationTo: 'media' },
                { name: 'imageUrl', type: 'text' },
            ],
        },
        {
            name: 'packaging',
            type: 'group',
            fields: [
                { name: 'description', type: 'textarea' },
                { name: 'image', type: 'upload', relationTo: 'media' },
                { name: 'imageUrl', type: 'text' },
            ],
        },
        {
            name: 'factory',
            type: 'group',
            fields: [
                { name: 'description', type: 'textarea' },
                { name: 'image', type: 'upload', relationTo: 'media' },
                { name: 'imageUrl', type: 'text' },
            ],
        },
        {
            name: 'certificationsSection',
            type: 'group',
            fields: [
                { name: 'description', type: 'textarea' },
                { name: 'image', type: 'upload', relationTo: 'media' },
                { name: 'imageUrl', type: 'text' },
            ],
        },
        {
            name: 'events',
            type: 'array',
            fields: [
                { name: 'description', type: 'textarea' },
                { name: 'image', type: 'upload', relationTo: 'media' },
                { name: 'imageUrl', type: 'text' },
            ],
        },
        {
            name: 'faqs',
            type: 'array',
            fields: [
                { name: 'question', type: 'text' },
                { name: 'answer', type: 'textarea' },
            ],
        },
        {
            name: 'documents',
            type: 'array',
            fields: [
                { name: 'name', type: 'text' },
                { name: 'size', type: 'text' },
                { name: 'url', type: 'text' },
                { name: 'file', type: 'upload', relationTo: 'media' },
            ],
        },
        {
            name: 'relatedProducts',
            type: 'relationship',
            relationTo: 'products',
            hasMany: true,
        },
        // Branded specific fields
        {
            name: 'brandLogo',
            type: 'upload',
            relationTo: 'media',
            admin: {
                condition: (data) => data.productType === 'branded'
            }
        },
        {
            name: 'brandLogoUrl',
            type: 'text',
            admin: {
                description: 'External brand logo URL',
                condition: (data) => data.productType === 'branded'
            }
        },
        {
            name: 'clinicalResearch',
            type: 'group',
            admin: {
                condition: (data) => data.productType === 'branded'
            },
            fields: [
                { name: 'title', type: 'text' },
                { name: 'description', type: 'textarea' },
                {
                    name: 'studies',
                    type: 'array',
                    fields: [
                        { name: 'title', type: 'text' },
                        { name: 'description', type: 'textarea' },
                        { name: 'link', type: 'text' },
                        { name: 'image', type: 'upload', relationTo: 'media' },
                        { name: 'imageUrl', type: 'text' },
                    ]
                }
            ]
        },
        // Vitamin specific fields
        {
            name: 'productIndications',
            type: 'group',
            admin: {
                condition: (data) => data.productType === 'vitamin-mineral'
            },
            fields: [
                { name: 'title', type: 'text' },
                {
                    name: 'indications',
                    type: 'array',
                    fields: [
                        { name: 'name', type: 'text' },
                        { name: 'icon', type: 'text' },
                        { name: 'description', type: 'textarea' },
                    ]
                }
            ]
        }
    ],
}
