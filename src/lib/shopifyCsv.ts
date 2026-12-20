export type CategorySlug =
  | 'all'
  | 'rc'
  | 'diecast'
  | 'hot-wheels'
  | 'construction'
  | 'rc-aviation'
  | 'figures'
  | 'collectibles'
  | 'garages';

export interface ProductGalleryImage {
  src: string;
  alt: string;
  position: number;
}

export interface ProductVariant {
  id: string;
  title: string;
  option1Name: string;
  option1Value: string;
  option2Name: string;
  option2Value: string;
  option3Name: string;
  option3Value: string;
  sku: string;
  price: number;
  compareAtPrice: number | null;
  inventoryQty: number;
  inventoryPolicy: string;
  requiresShipping: boolean;
  available: boolean;
  stockLabel: 'In Stock' | 'Low Stock' | 'Out of Stock';
  image: string | null;
}

export interface ProductSpecRow {
  label: string;
  value: string;
  mono?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  rawTitle: string;
  brand: string;
  brandSlug: string;
  rawVendor: string;
  rawType: string;
  rawCategory: string;
  subtitle: string;
  categoryLabel: string;
  categories: CategorySlug[];
  tags: string[];
  price: number;
  compareAtPrice: number | null;
  availableQty: number;
  badge: 'Best Seller' | 'New Arrival' | null;
  stock: 'In Stock' | 'Low Stock' | 'Out of Stock';
  popularity: number;
  isNew: boolean;
  isBestSeller: boolean;
  description: string;
  descriptionHighlights: string[];
  img: string;
  imgAlt: string;
  gallery: ProductGalleryImage[];
  variants: ProductVariant[];
  specRows: ProductSpecRow[];
  hasMissingDescription: boolean;
}

export interface ImportReport {
  totalCsvRows: number;
  uniqueHandles: number;
  importedCount: number;
  totalUniqueImages: number;
  duplicatesSkipped: { handle: string; keptHandle: string; title: string; price: number }[];
  missingDescriptions: string[];
  missingImages: string[];
  inferredTypes: { handle: string; inferred: CategorySlug[] }[];
  inferredVendors: { handle: string; rawVendor: string; inferredBrand: string }[];
  skippedInactive: string[];
}

export interface ParsedCatalogResult {
  products: Product[];
  brands: { name: string; count: number; slug: string }[];
  categoryCounts: Record<CategorySlug, number>;
  report: ImportReport;
}

/**
 * RFC-4180 compliant CSV parser that safely handles quoted multiline HTML fields,
 * escaped double quotes (""), and CRLF/LF line endings.
 */
export function parseCsvRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  const cleanText = text.replace(/^\uFEFF/, '');

  for (let i = 0; i < cleanText.length; i++) {
    const ch = cleanText[i];
    if (inQuotes) {
      if (ch === '"') {
        if (cleanText[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r') {
      // Ignore CR; handle LF
    } else if (ch === '\n') {
      row.push(field);
      if (row.some((cell) => cell.trim() !== '')) {
        rows.push(row);
      }
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (row.some((cell) => cell.trim() !== '')) {
      rows.push(row);
    }
  }

  return rows;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function normalizeVendor(rawVendor: string, title: string): { brand: string; inferred: boolean } {
  const v = rawVendor.trim();
  const lower = v.toLowerCase();
  const lowerTitle = title.toLowerCase();

  if (!v || lower === 'my store') {
    if (lowerTitle.startsWith('pop race')) return { brand: 'POP RACE', inferred: true };
    if (lowerTitle.startsWith('hstar')) return { brand: 'HSTAR', inferred: true };
    if (lowerTitle.startsWith('hot wheels')) return { brand: 'Hot Wheels', inferred: true };
    if (lowerTitle.startsWith('bburago')) return { brand: 'Bburago', inferred: true };
    if (lowerTitle.startsWith('moreart')) return { brand: 'MoreArt', inferred: true };
    if (lowerTitle.startsWith('jada')) return { brand: 'JADA Toys', inferred: true };
    if (lowerTitle.startsWith('trasped')) return { brand: 'TRASPED', inferred: true };
    return { brand: 'TOY VAULT', inferred: true };
  }

  const vendorMap: Record<string, string> = {
    hotwheels: 'Hot Wheels',
    'hot wheels': 'Hot Wheels',
    mordernart: 'ModernArt',
    modernart: 'ModernArt',
    'trends hobby': 'Trends Hobby',
    'mn model': 'MN Model',
    'hb toys': 'HB Toys',
    jada: 'JADA Toys',
    'pop race': 'POP RACE',
    'zd toys': 'ZD Toys',
    'ty models': 'TY Models',
    rastar: 'RASTAR',
    moreart: 'MoreArt',
    bburago: 'Bburago',
    coolcar: 'COOLCAR',
    trasped: 'TRASPED',
    yegao: 'YEGAO',
    hstar: 'HSTAR',
    cca: 'CCA',
    mnrc: 'MNRC',
    suchiyu: 'Suchiyu',
    xq: 'XQ',
    '9-ch': '9-CH',
    '11-ch': '11-CH',
    oydl: 'OYDL',
    grandista: 'Grandista',
    inspired: 'Inspired',
    matchbox: 'Matchbox',
    'bandai namco': 'Bandai Namco',
    'racing rally': 'Racing Rally',
    jimyog: 'Jimyog',
    whoosh: 'Whoosh',
  };

  return { brand: vendorMap[lower] ?? v, inferred: false };
}

function cleanProductTitle(rawTitle: string): string {
  return rawTitle.replace(/^title:\s*/i, '').trim();
}

function parseNumber(raw: string | undefined, fallback = 0): number {
  if (!raw) return fallback;
  const cleaned = raw.replace(/[^0-9.-]/g, '');
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : fallback;
}

function stockStatusFromQty(qty: number, policy: string): 'In Stock' | 'Low Stock' | 'Out of Stock' {
  if (qty <= 0 && policy.toLowerCase() !== 'continue') return 'Out of Stock';
  if (qty > 0 && qty <= 10) return 'Low Stock';
  return 'In Stock';
}

function extractCategories(
  rawType: string,
  rawCategory: string,
  tags: string[],
  title: string
): { categories: CategorySlug[]; primaryLabel: string; inferred: boolean } {
  const typeL = rawType.trim().toLowerCase();
  const catL = rawCategory.trim().toLowerCase();
  const tagSet = new Set(tags.map((t) => t.trim().toLowerCase()));
  const titleL = title.toLowerCase();

  const categories = new Set<CategorySlug>();
  let inferred = false;
  let primaryLabel = 'Collectibles';

  if (typeL === 'r/c') {
    categories.add('rc');
    primaryLabel = 'RC Vehicles';
    if (tagSet.has('construction') || /excavator|dump truck|crane/.test(titleL)) {
      categories.add('construction');
      primaryLabel = 'Construction Vehicles';
    }
    if (/jet|helicopter|aircraft|plane|drone/.test(titleL)) {
      categories.add('rc-aviation');
      primaryLabel = 'RC Jets & Helicopters';
    }
  } else if (typeL === 'construction') {
    categories.add('construction');
    if (tagSet.has('r/c') || /\brc\b|remote control/.test(titleL)) {
      categories.add('rc');
    }
    primaryLabel = 'Construction Vehicles';
  } else if (typeL === 'garage') {
    categories.add('garages');
    categories.add('collectibles');
    primaryLabel = 'Die-Cast Garages & Displays';
  } else if (typeL === 'hotwheels') {
    categories.add('hot-wheels');
    categories.add('diecast');
    primaryLabel = 'Hot Wheels';
  } else if (typeL === 'matchbox') {
    categories.add('diecast');
    categories.add('collectibles');
    primaryLabel = 'Die-Cast Cars & Bikes';
  } else if (typeL === 'die cast collectible model') {
    categories.add('diecast');
    categories.add('collectibles');
    primaryLabel = 'Die-Cast Cars & Bikes';
  } else if (typeL === 'action figures') {
    categories.add('figures');
    categories.add('collectibles');
    primaryLabel = 'Action Figures';
  } else if (typeL === 'model') {
    categories.add('collectibles');
    primaryLabel = 'Collectibles & Playsets';
  } else {
    // Fallback inference when Shopify Type column is blank
    inferred = true;
    if (tagSet.has('construction') || /dump truck|excavator|crane/.test(titleL)) {
      categories.add('construction');
      if (tagSet.has('r/c') || /\brc\b|remote control/.test(titleL)) categories.add('rc');
      primaryLabel = 'Construction Vehicles';
    } else if (catL.includes('remote control') || tagSet.has('r/c')) {
      categories.add('rc');
      primaryLabel = 'RC Vehicles';
    } else if (catL.includes('action figure') || tagSet.has('marvel') || tagSet.has('anime')) {
      categories.add('figures');
      categories.add('collectibles');
      primaryLabel = 'Action Figures';
    } else if (tagSet.has('hotwheels')) {
      categories.add('hot-wheels');
      categories.add('diecast');
      primaryLabel = 'Hot Wheels';
    } else if (catL.includes('toy cars') || catL.includes('scale models') || tagSet.has('die-cast')) {
      categories.add('diecast');
      categories.add('collectibles');
      primaryLabel = 'Die-Cast Cars & Bikes';
    } else {
      categories.add('collectibles');
      primaryLabel = 'Collectibles & Playsets';
    }
  }

  return {
    categories: Array.from(categories),
    primaryLabel,
    inferred,
  };
}

interface ParsedHtmlInfo {
  summary: string;
  highlights: string[];
  specs: Record<string, string>;
}

const NOISE_LINE_RE =
  /^(be the first to|like|comment|save|more options|recommended product title:|bulk orders:|suitable for:)/i;

function normalizeText(input: string): string {
  return input
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:])/g, '$1')
    .trim();
}

function parseDescriptionHtml(html: string): ParsedHtmlInfo {
  if (!html || !html.trim()) {
    return { summary: '', highlights: [], specs: {} };
  }

  let doc: Document | null = null;
  if (typeof DOMParser !== 'undefined') {
    try {
      doc = new DOMParser().parseFromString(html, 'text/html');
    } catch {
      doc = null;
    }
  }

  if (!doc) {
    const plain = normalizeText(
      html
        .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/(p|li|h[1-6]|div)>/gi, '\n')
        .replace(/<[^>]+>/g, ' ')
    );
    return { summary: plain, highlights: [], specs: {} };
  }

  // Strip embedded SVG / script / style elements (e.g. pasted Instagram icons)
  doc.querySelectorAll('svg, script, style').forEach((el) => el.remove());

  const specs: Record<string, string> = {};
  const highlights: string[] = [];
  const paragraphParts: string[] = [];
  const seenLines = new Set<string>();

  const processLine = (rawLine: string, isBullet: boolean) => {
    const line = normalizeText(rawLine.replace(/^[•*\-]\s*/, ''));
    if (!line || line.length < 2) return;
    if (NOISE_LINE_RE.test(line)) return;
    if (/^key features:?$/i.test(line)) return;
    if (/^set includes:?$/i.test(line)) return;

    const dedupeKey = line.toLowerCase();
    if (seenLines.has(dedupeKey)) return;
    seenLines.add(dedupeKey);

    const colonMatch = line.match(/^([A-Za-z][A-Za-z0-9 /\-]{1,28}):\s*(.+)$/);
    if (colonMatch) {
      const k = normalizeText(colonMatch[1]);
      const v = normalizeText(colonMatch[2]);
      if (v && !NOISE_LINE_RE.test(k + ':')) {
        if (!specs[k]) specs[k] = v;
        if (isBullet || v.length <= 120) {
          highlights.push(`${k}: ${v}`);
          return;
        }
      }
    }

    if (isBullet) {
      highlights.push(line);
    } else {
      paragraphParts.push(line);
    }
  };

  // Extract structured list items first
  const listItems = Array.from(doc.querySelectorAll('li'));
  listItems.forEach((li) => {
    // Only extract leaf text chunks without duplicating nested li text
    const clone = li.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('ul, ol').forEach((nested) => nested.remove());
    processLine(clone.textContent ?? '', true);
  });

  // Extract non-list paragraphs / headings / Instagram-style br-separated blocks
  const blockEls = Array.from(doc.querySelectorAll('p, h1, h2, h3, h4'));
  for (const el of blockEls) {
    if (el.closest('li')) continue;
    const rawHtmlWithBreaks = el.innerHTML.replace(/<br\s*\/?>/gi, '\n');
    const temp = doc.createElement('div');
    temp.innerHTML = rawHtmlWithBreaks;
    const lines = (temp.textContent ?? '').split('\n');
    for (const l of lines) {
      const trimmed = normalizeText(l);
      if (!trimmed) continue;
      if (/^[•*]\s*/.test(trimmed)) {
        processLine(trimmed, true);
      } else {
        processLine(trimmed, false);
      }
    }
  }

  // Pick the most descriptive prose sentence as summary
  let summary = '';
  const proseParagraphs = paragraphParts.filter((p) => p.length > 40);
  if (proseParagraphs.length > 0) {
    summary = proseParagraphs[0];
  } else if (paragraphParts.length > 0) {
    summary = paragraphParts.join(' · ');
  }

  return { summary, highlights, specs };
}

function formatMetafieldValue(val: string): string {
  return val
    .split(';')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) =>
      part
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
    )
    .join(', ');
}

function buildSpecRows(
  brand: string,
  parsedSpecs: Record<string, string>,
  metafields: Record<string, string>,
  title: string
): { specRows: ProductSpecRow[]; scale: string } {
  const rows: ProductSpecRow[] = [];
  const used = new Set<string>();

  const addRow = (label: string, value: string | undefined, mono = false) => {
    const v = (value ?? '').trim();
    const key = label.toLowerCase();
    if (!v || used.has(key)) return;
    if (/unknown/i.test(v)) return;
    used.add(key);
    rows.push({ label, value: v, mono });
  };

  const findSpec = (...candidates: string[]): string | undefined => {
    const entries = Object.entries(parsedSpecs);
    for (const cand of candidates) {
      const match = entries.find(([k]) => k.toLowerCase() === cand.toLowerCase());
      if (match) return match[1];
    }
    return undefined;
  };

  const inferredScaleMatch = title.match(/\b1\s*[:/]\s*(?:10|12|14|16|18|20|24|32|43|64|9)\b/);
  const scale =
    findSpec('Scale') ??
    (inferredScaleMatch ? inferredScaleMatch[0].replace(/\s+/g, '').replace('/', ':') : 'Collector Scale');

  addRow('Brand', findSpec('Brand') ?? brand);
  addRow('Model', findSpec('Model', 'Product Code', 'Character', 'Vehicle'));
  addRow('Scale', scale, true);
  addRow(
    'Material',
    findSpec('Material', 'Body Material', 'Build', 'Chassis') ??
      (metafields.material ? formatMetafieldValue(metafields.material) : undefined) ??
      (metafields.scaleMaterial ? formatMetafieldValue(metafields.scaleMaterial) : undefined)
  );
  addRow(
    'Color',
    findSpec('Colour', 'Color', 'Finish', 'Color Scheme', 'Colour Scheme') ??
      (metafields.color ? formatMetafieldValue(metafields.color) : undefined)
  );
  addRow('Dimensions', findSpec('Dimensions', 'Truck Size', 'Size', 'Length', 'Height'));
  addRow('Drive / Control', findSpec('Drive System', 'Control', 'Remote Frequency', 'Channels'));
  addRow(
    'Battery / Power',
    findSpec('Battery', 'Power', 'Charging') ??
      (metafields.batteryType ? formatMetafieldValue(metafields.batteryType) : undefined)
  );
  addRow(
    'Recommended Age',
    findSpec('Recommended Age') ??
      (metafields.ageGroup ? formatMetafieldValue(metafields.ageGroup) : undefined)
  );
  addRow(
    'Suitable Space',
    metafields.suitableSpace ? formatMetafieldValue(metafields.suitableSpace) : undefined
  );
  addRow(
    'Skill Level',
    metafields.skillLevel ? formatMetafieldValue(metafields.skillLevel) : undefined
  );

  return { specRows: rows.slice(0, 8), scale };
}

export function parseShopifyCsvCatalog(csvText: string): ParsedCatalogResult {
  const table = parseCsvRows(csvText);
  if (table.length < 2) {
    return {
      products: [],
      brands: [],
      categoryCounts: {
        all: 0,
        rc: 0,
        diecast: 0,
        'hot-wheels': 0,
        construction: 0,
        'rc-aviation': 0,
        figures: 0,
        collectibles: 0,
        garages: 0,
      },
      report: {
        totalCsvRows: 0,
        uniqueHandles: 0,
        importedCount: 0,
        totalUniqueImages: 0,
        duplicatesSkipped: [],
        missingDescriptions: [],
        missingImages: [],
        inferredTypes: [],
        inferredVendors: [],
        skippedInactive: [],
      },
    };
  }

  const headers = table[0].map((h) => h.trim());
  const dataRows = table.slice(1);
  const idx = (name: string) => headers.indexOf(name);
  const cell = (row: string[], name: string) => {
    const i = idx(name);
    return i >= 0 ? (row[i] ?? '').trim() : '';
  };

  // Group all rows by Handle so variants and gallery images are preserved
  const groups = new Map<string, string[][]>();
  for (const row of dataRows) {
    const handle = cell(row, 'Handle');
    if (!handle) continue;
    const existing = groups.get(handle);
    if (existing) existing.push(row);
    else groups.set(handle, [row]);
  }

  const report: ImportReport = {
    totalCsvRows: dataRows.length,
    uniqueHandles: groups.size,
    importedCount: 0,
    totalUniqueImages: 0,
    duplicatesSkipped: [],
    missingDescriptions: [],
    missingImages: [],
    inferredTypes: [],
    inferredVendors: [],
    skippedInactive: [],
  };

  const candidates: Product[] = [];
  const allUniqueImgUrls = new Set<string>();

  for (const [handle, rows] of groups.entries()) {
    const primaryRow = rows.find((r) => cell(r, 'Title') !== '') ?? rows[0];
    const status = cell(primaryRow, 'Status').toLowerCase();
    const published = cell(primaryRow, 'Published').toLowerCase();
    if ((status && status !== 'active') || published === 'false') {
      report.skippedInactive.push(handle);
      continue;
    }

    const rawTitle = cell(primaryRow, 'Title');
    if (!rawTitle) continue;
    const title = cleanProductTitle(rawTitle);
    const rawVendor = cell(primaryRow, 'Vendor');
    const rawType = cell(primaryRow, 'Type');
    const rawCategory = cell(primaryRow, 'Product Category');
    const tags = cell(primaryRow, 'Tags')
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const { brand, inferred: vendorInferred } = normalizeVendor(rawVendor, title);
    if (vendorInferred) {
      report.inferredVendors.push({ handle, rawVendor: rawVendor || '(blank)', inferredBrand: brand });
    }

    const { categories, primaryLabel, inferred: typeInferred } = extractCategories(
      rawType,
      rawCategory,
      tags,
      title
    );
    if (typeInferred) {
      report.inferredTypes.push({ handle, inferred: categories });
    }

    // Collect & deduplicate product gallery images ordered by Image Position
    const imageMap = new Map<string, ProductGalleryImage>();
    for (const r of rows) {
      const src = cell(r, 'Image Src');
      if (!src) continue;
      if (!imageMap.has(src)) {
        const pos = parseNumber(cell(r, 'Image Position'), imageMap.size + 1);
        const alt = cell(r, 'Image Alt Text') || `${title} — view ${imageMap.size + 1}`;
        imageMap.set(src, { src, alt, position: pos });
      }
    }
    const gallery = Array.from(imageMap.values()).sort((a, b) => a.position - b.position);
    if (gallery.length === 0) {
      report.missingImages.push(handle);
    }

    // Build variants from rows containing Option values or Variant Price
    const option1Name = cell(primaryRow, 'Option1 Name') || 'Title';
    const option2Name = cell(primaryRow, 'Option2 Name');
    const option3Name = cell(primaryRow, 'Option3 Name');
    const variants: ProductVariant[] = [];

    rows.forEach((r, rowIdx) => {
      const priceRaw = cell(r, 'Variant Price');
      const opt1 = cell(r, 'Option1 Value');
      if (!priceRaw && !opt1 && rowIdx > 0) return;
      const opt2 = cell(r, 'Option2 Value');
      const opt3 = cell(r, 'Option3 Value');
      const price = parseNumber(priceRaw, 0);
      const compareRaw = cell(r, 'Variant Compare At Price');
      const compareAtPrice = compareRaw ? parseNumber(compareRaw, 0) : null;
      const inventoryQty = Math.max(0, Math.round(parseNumber(cell(r, 'Variant Inventory Qty'), 0)));
      const inventoryPolicy = cell(r, 'Variant Inventory Policy') || 'deny';
      const sku = cell(r, 'Variant SKU');
      const variantImg = cell(r, 'Variant Image') || null;
      const stockLabel = stockStatusFromQty(inventoryQty, inventoryPolicy);
      const titleParts = [opt1, opt2, opt3].filter((p) => p && p !== 'Default Title');
      variants.push({
        id: `${handle}-v${variants.length + 1}`,
        title: titleParts.length > 0 ? titleParts.join(' / ') : 'Standard Edition',
        option1Name,
        option1Value: opt1 || 'Default Title',
        option2Name,
        option2Value: opt2,
        option3Name,
        option3Value: opt3,
        sku,
        price,
        compareAtPrice: compareAtPrice && compareAtPrice > price ? compareAtPrice : null,
        inventoryQty,
        inventoryPolicy,
        requiresShipping: cell(r, 'Variant Requires Shipping').toLowerCase() !== 'false',
        available: stockLabel !== 'Out of Stock',
        stockLabel,
        image: variantImg,
      });
    });

    if (variants.length === 0) {
      variants.push({
        id: `${handle}-v1`,
        title: 'Standard Edition',
        option1Name: 'Title',
        option1Value: 'Default Title',
        option2Name: '',
        option2Value: '',
        option3Name: '',
        option3Value: '',
        sku: '',
        price: 0,
        compareAtPrice: null,
        inventoryQty: 0,
        inventoryPolicy: 'deny',
        requiresShipping: true,
        available: false,
        stockLabel: 'Out of Stock',
        image: null,
      });
    }

    const totalQty = variants.reduce((sum, v) => sum + v.inventoryQty, 0);
    const defaultVariant = variants[0];
    const overallStock: Product['stock'] =
      totalQty <= 0 && variants.every((v) => !v.available)
        ? 'Out of Stock'
        : totalQty <= 10
        ? 'Low Stock'
        : 'In Stock';

    // Parse Body HTML safely into structured summary + highlights + spec rows
    const rawBody = cell(primaryRow, 'Body (HTML)');
    const parsedHtml = parseDescriptionHtml(rawBody);
    const hasMissingDescription = !rawBody.trim();
    if (hasMissingDescription) {
      report.missingDescriptions.push(handle);
    }

    const metafields: Record<string, string> = {
      batterySize: cell(primaryRow, 'Battery size (product.metafields.shopify.battery-size)'),
      batteryType: cell(primaryRow, 'Battery type (product.metafields.shopify.battery-type)'),
      color: cell(primaryRow, 'Color (product.metafields.shopify.color-pattern)'),
      material: cell(primaryRow, 'Material (product.metafields.shopify.material)'),
      scaleMaterial: cell(primaryRow, 'Scale model material (product.metafields.shopify.scale-model-material)'),
      ageGroup: cell(primaryRow, 'Recommended age group (product.metafields.shopify.recommended-age-group)'),
      skillLevel: cell(primaryRow, 'Skill level (product.metafields.shopify.skill-level)'),
      suitableSpace: cell(primaryRow, 'Suitable space (product.metafields.shopify.suitable-space)'),
    };

    const { specRows, scale } = buildSpecRows(brand, parsedHtml.specs, metafields, title);

    const modelCode =
      parsedHtml.specs['Product Code'] ||
      parsedHtml.specs['Model'] ||
      defaultVariant.sku ||
      `TV-${slugify(handle).slice(0, 10).toUpperCase()}`;

    const description =
      parsedHtml.summary ||
      `${title} by ${brand}. Authentic collector-grade ${primaryLabel.toLowerCase()} available via direct WhatsApp enquiry.`;

    const subtitleScale = scale && scale !== 'Collector Scale' ? ` • ${scale}` : '';
    const subtitle = `${brand}${subtitleScale}`;

    const img = gallery[0]?.src ?? '';
    gallery.forEach((g) => allUniqueImgUrls.add(g.src));

    candidates.push({
      id: handle,
      slug: handle,
      sku: defaultVariant.sku || modelCode.replace(/\s+/g, '-').toUpperCase(),
      name: title,
      rawTitle,
      brand,
      brandSlug: slugify(brand),
      rawVendor,
      rawType,
      rawCategory,
      subtitle,
      categoryLabel: primaryLabel,
      categories,
      tags,
      price: defaultVariant.price,
      compareAtPrice: defaultVariant.compareAtPrice,
      availableQty: totalQty,
      badge: null,
      stock: overallStock,
      popularity: totalQty * 2 + gallery.length * 10 + (hasMissingDescription ? 0 : 15),
      isNew: false,
      isBestSeller: false,
      description,
      descriptionHighlights: parsedHtml.highlights.slice(0, 14),
      img,
      imgAlt: title,
      gallery,
      variants,
      specRows,
      hasMissingDescription,
    });
  }

  // Deduplicate exact duplicate listings (same normalized title & identical primary image)
  const seenKeys = new Map<string, number>();
  const products: Product[] = [];

  for (const item of candidates) {
    const dedupeKey = `${item.name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()}::${item.img}`;
    const existingIdx = seenKeys.get(dedupeKey);
    if (existingIdx !== undefined) {
      const existing = products[existingIdx];
      const itemScore =
        (item.hasMissingDescription ? 0 : 100) +
        item.descriptionHighlights.length * 5 +
        item.gallery.length * 2;
      const existingScore =
        (existing.hasMissingDescription ? 0 : 100) +
        existing.descriptionHighlights.length * 5 +
        existing.gallery.length * 2;

      if (itemScore > existingScore) {
        report.duplicatesSkipped.push({
          handle: existing.slug,
          keptHandle: item.slug,
          title: existing.name,
          price: existing.price,
        });
        products[existingIdx] = item;
      } else {
        report.duplicatesSkipped.push({
          handle: item.slug,
          keptHandle: existing.slug,
          title: item.name,
          price: item.price,
        });
      }
      continue;
    }

    seenKeys.set(dedupeKey, products.length);
    products.push(item);
  }

  // Tag top 4 featured best sellers (spread across major categories) and 4 new arrivals
  const bestSellerSlugs = new Set<string>();
  const pickOneByCategory = (cat: CategorySlug) => {
    const found = products
      .filter((p) => p.categories.includes(cat) && !bestSellerSlugs.has(p.slug) && p.gallery.length >= 1)
      .sort((a, b) => b.popularity - a.popularity)[0];
    if (found) bestSellerSlugs.add(found.slug);
  };
  pickOneByCategory('rc');
  pickOneByCategory('diecast');
  pickOneByCategory('garages');
  pickOneByCategory('figures');
  if (bestSellerSlugs.size < 4) {
    for (const p of [...products].sort((a, b) => b.popularity - a.popularity)) {
      if (bestSellerSlugs.size >= 4) break;
      bestSellerSlugs.add(p.slug);
    }
  }

  const newArrivalSlugs = new Set<string>();
  const recentOrder = [
    'hot-wheels-flf56-g-car-culture-team-transport-1-64-diecast-cars-transporters',
    'pop-race-prdc-002-nissan-skyline-gt-r-r32-dark-chrome',
    'trends-hobby-1-64-scale-porsche-911-gt3-r',
    'jada-jd37023-2020-toyota-gr-supra-hks-jdm-tuners',
  ];
  for (const s of recentOrder) {
    const match = products.find((p) => p.slug === s && !bestSellerSlugs.has(p.slug));
    if (match) newArrivalSlugs.add(match.slug);
  }
  for (const p of [...products].reverse()) {
    if (newArrivalSlugs.size >= 4) break;
    if (!bestSellerSlugs.has(p.slug)) newArrivalSlugs.add(p.slug);
  }

  for (const p of products) {
    if (bestSellerSlugs.has(p.slug)) {
      p.isBestSeller = true;
      p.badge = 'Best Seller';
    } else if (newArrivalSlugs.has(p.slug) || p.tags.some((t) => /2026|new/i.test(t))) {
      p.isNew = true;
      p.badge = 'New Arrival';
    }
  }

  // Compute brand counts & category counts
  const brandCountMap = new Map<string, number>();
  const categoryCounts: Record<CategorySlug, number> = {
    all: products.length,
    rc: 0,
    diecast: 0,
    'hot-wheels': 0,
    construction: 0,
    'rc-aviation': 0,
    figures: 0,
    collectibles: 0,
    garages: 0,
  };

  for (const p of products) {
    brandCountMap.set(p.brand, (brandCountMap.get(p.brand) ?? 0) + 1);
    for (const c of p.categories) {
      categoryCounts[c] = (categoryCounts[c] ?? 0) + 1;
    }
  }

  const brands = Array.from(brandCountMap.entries())
    .map(([name, count]) => ({ name, count, slug: slugify(name) }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  report.importedCount = products.length;
  report.totalUniqueImages = allUniqueImgUrls.size;

  return { products, brands, categoryCounts, report };
}

export async function loadShopifyCatalog(csvUrl = '/assets/aistudio/products_export_1_7ac88f56.csv'): Promise<ParsedCatalogResult> {
  const response = await fetch(csvUrl);
  if (!response.ok) {
    throw new Error(`Failed to load Shopify CSV (${response.status} ${response.statusText})`);
  }
  const csvText = await response.text();
  return parseShopifyCsvCatalog(csvText);
}
