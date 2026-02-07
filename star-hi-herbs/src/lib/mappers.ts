import type { Product as PayloadProduct, Category as PayloadCategory, Media, Certification } from '@/payload-types';
import type { Product as FrontendProduct, ProductCategory as FrontendCategory } from '@/data';

/**
 * Helper to get image URL from Media or ID
 */
export const getImageUrl = (media: number | Media | null | undefined): string => {
    if (!media) return '';
    if (typeof media === 'number') return ''; // Or some placeholder if we only have ID
    return media.url || '';
};

/**
 * Maps Payload Product to Frontend Product
 */
export const mapProduct = (p: PayloadProduct): FrontendProduct | null => {
    if (!p) return null;

    // Resolve category
    let categoryName = '';
    let categorySlug = '';
    // Since we are fetching on server, we might populate category. 
    // If it's just ID, we can't get name/slug without looking it up or populating.
    // We assume depth is sufficient.
    if (typeof p.category !== 'number' && p.category) {
        categoryName = p.category.name;
        categorySlug = p.category.slug;
    }

    // Certifications
    const certifications = (p.certifications || [])
        .map(c => {
            if (typeof c === 'number') return '';
            return c.name;
        })
        .filter(Boolean);

    // Gallery
    const gallery = (p.gallery || [])
        .map(g => getImageUrl(g.image))
        .filter(Boolean);

    // Benefits
    const benefits = (p.benefits || [])
        .map(b => b.benefit || '')
        .filter(Boolean);

    return {
        id: p.id,
        slug: p.slug,
        name: p.name,
        categoryId: typeof p.category === 'number' ? String(p.category) : String(p.category.id),
        categorySlug,
        categoryName,
        standardization: p.standardization || '',
        latinName: p.latinName || '',
        plantPart: p.plantPart || '',
        image: getImageUrl(p.image),
        gallery,
        certifications,
        description: '', // Rich text handling needed, but skipping for now or returning empty if plain text expected. 
        // Frontend expects string? interface says string. 
        // Payload has complex object. We might need a serializer.
        shortDescription: p.shortDescription || '',
        benefits,
        specifications: p.specifications as any, // Type mismatch might occur, cast to any for now or map precisely
        applications: (p.applications || []).map(a => a.application || '').filter(Boolean),
        documents: (p.documents || []).map(d => ({
            id: d.id || '',
            name: d.name || '',
            url: getImageUrl(d.file) || d.url || '',
            size: d.size || ''
        })),
        research: '', // Rich text
        featured: p.featured || false,
        updatedAt: p.updatedAt,
        createdAt: p.createdAt,
        productType: p.productType as any,
        // Vitamins & Minerals
        productIndications: (p as any).productIndications ? {
            title: (p as any).productIndications.title || '',
            description: (p as any).productIndications.description || '',
            indications: ((p as any).productIndications.indications || []).map((i: any) => ({
                name: i.name || '',
                icon: getImageUrl(i.icon),
                description: i.description || ''
            }))
        } : undefined,
        productApplications: (p as any).productApplications ? {
            title: (p as any).productApplications.title || '',
            description: (p as any).productApplications.description || '',
            applications: ((p as any).productApplications.applications || []).map((a: any) => ({
                name: a.name || '',
                icon: getImageUrl(a.icon),
                description: a.description || ''
            }))
        } : undefined,

        // Relationships
        isParentProduct: (p as any).isParentProduct || false,
        parentProductId: (p as any).parentProduct ? (typeof (p as any).parentProduct === 'object' ? String((p as any).parentProduct.id) : String((p as any).parentProduct)) : undefined,
        childProducts: ((p as any).childProducts || []).map((cp: any) => typeof cp === 'object' ? String(cp.id) : String(cp)),

        // Branded Ingredients
        brandLogo: getImageUrl((p as any).brandLogo),
        clinicalResearch: (p as any).clinicalResearch ? {
            title: (p as any).clinicalResearch.title || '',
            description: (p as any).clinicalResearch.description || '',
            studies: ((p as any).clinicalResearch.studies || []).map((s: any) => ({
                title: s.title || '',
                description: s.description || '',
                link: s.link || '',
                image: getImageUrl(s.image)
            }))
        } : undefined,
        healthClaims: (p as any).healthClaims ? {
            title: (p as any).healthClaims.title || '',
            claims: ((p as any).healthClaims.claims || []).map((c: any) => c.claim || c)
        } : undefined,
        whitepaper: (p as any).whitepaper ? {
            title: (p as any).whitepaper.title || '',
            description: (p as any).whitepaper.description || '',
            link: (p as any).whitepaper.link || '',
            image: getImageUrl((p as any).whitepaper.image)
        } : undefined,
        mechanism: (p as any).mechanism ? {
            title: (p as any).mechanism.title || '',
            description: (p as any).mechanism.description || '',
            image: getImageUrl((p as any).mechanism.image)
        } : undefined,
        sustainability: (p as any).sustainability ? {
            title: (p as any).sustainability.title || '',
            description: (p as any).sustainability.description || '',
            points: ((p as any).sustainability.points || []).map((pt: any) => pt.point || pt),
            image: getImageUrl((p as any).sustainability.image)
        } : undefined,
        whyChoose: (p as any).whyChoose ? {
            title: (p as any).whyChoose.title || '',
            description: (p as any).whyChoose.description || '',
            points: ((p as any).whyChoose.points || []).map((pt: any) => pt.point || pt),
            image: getImageUrl((p as any).whyChoose.image)
        } : undefined,

        // Supplier Info
        supplierInfo: p.supplierInfo ? { points: (p.supplierInfo.points || []).map((P: any) => P.point || '').filter(Boolean) } : undefined,
    };
};

/**
 * Maps Payload Category to Frontend Category
 */
export const mapCategory = (c: PayloadCategory): FrontendCategory | null => {
    if (!c) return null;

    return {
        id: c.id,
        slug: c.slug,
        name: c.name,
        description: c.description || '',
        image: getImageUrl(c.image),
        heroImage: getImageUrl(c.heroImage),
        homepageImage: getImageUrl(c.homepageImage),
        count: c.count || 0,
        updatedAt: c.updatedAt,
        createdAt: c.createdAt,
        // Products would need to be populated if requested
    };
};

const mapBlogAuthor = (a: any): any => ({
    id: a.id,
    name: a.name || '',
    role: a.role || '',
    image: getImageUrl(a.image),
    bio: a.bio || '',
    certificates: (a.certificates || []).map((c: any) => c.certificate || c)
});

const mapBlogCategory = (c: any): any => ({
    id: c.id,
    name: c.name || '',
    slug: c.slug || '',
    description: c.description || ''
});

const mapBlogTag = (t: any): any => ({
    id: t.id,
    name: t.name || '',
    slug: t.slug || ''
});

export const mapBlogPost = (p: any): any => {
    return {
        id: p.id,
        title: p.title || '',
        slug: p.slug || '',
        excerpt: p.excerpt || '',
        content: p.content || '',
        image: getImageUrl(p.image),
        publishedAt: p.publishedAt || p.createdAt,
        updatedAt: p.updatedAt,
        authorId: typeof p.author === 'object' ? p.author?.id : p.author,
        author: typeof p.author === 'object' ? mapBlogAuthor(p.author) : undefined,
        categoryId: typeof p.category === 'object' ? p.category?.id : p.category,
        category: typeof p.category === 'object' ? mapBlogCategory(p.category) : undefined,
        tagIds: (p.tags || []).map((t: any) => typeof t === 'object' ? t.id : t),
        tags: (p.tags || []).map((t: any) => typeof t === 'object' ? mapBlogTag(t) : undefined).filter(Boolean),
        readTime: p.readTime || 5,
        tableOfContents: p.tableOfContents || []
    };
};

export const mapJob = (j: any): any => {
    return {
        id: j.id,
        title: j.title || '',
        slug: j.slug || '',
        location: j.location || '',
        type: j.type || '',
        department: j.department || '',
        description: j.description || '',
        requirements: (j.requirements || []).map((r: any) => r.requirement || r),
        responsibilities: (j.responsibilities || []).map((r: any) => r.responsibility || r),
        postedAt: j.postedAt || j.createdAt
    };
};

export { mapBlogCategory, mapBlogTag, mapBlogAuthor };
