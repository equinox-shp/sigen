import type { EntityConfig, EntityKey, SocmedGroup } from '@/types/signature'

export const IMG_BASE_URL = 'https://sigen.equinoxshipping.co.id/img'
export const DEFAULT_WEBSITE_URL = 'https://equinoxshipping.co.id'
export const COMPLAINT_URL = 'https://equinoxshipping.co.id/complaint'
export const EMERGENCY_NUMBER = '+62 811 9001 8048'
export const EMERGENCY_USERS: readonly string[] = ['eli', 'yossy']

/**
 * Entity configuration for the HTML Signature Generator.
 * Converted directly from entities.php.
 */
export const ENTITIES: Record<EntityKey, EntityConfig> = {
  mgt: {
    label: 'Equinox Management',
    emailField: 'email1',
    emailDomain: '@equinoxshipping.co.id',
    tel: '+62 21 7918 7006-07',
    telLink: '+622179187006',
    address:
      '<strong>Equinox Shipping Group</strong><br/>Globe Building 4<sup>th</sup> &amp; 5<sup>th</sup> Floor,<br/>Jl. Warung Jati Barat Kav. 31-33, Jakarta 12740, Indonesia',
    company: '<strong>Equinox Shipping Group</strong>',
    logo: { src: 'logo.png', width: 80, height: 40 },
    socmed: 'default',
    website: 'https://equinoxshipping.co.id',
    complaint: true,
  },
  'ebu-cruise': {
    label: 'EBU Cruise',
    emailField: 'email1',
    emailDomain: '@equinoxshipping.co.id',
    tel: '+62 21 7918 7006-07',
    telLink: '+622179187006',
    address:
      '<strong>PT. Equinox Bahari Utama<br/>Part of Equinox Shipping Group</strong><br/>Globe Building 4<sup>th</sup> &amp; 5<sup>th</sup> Floor,<br/>Jl. Warung Jati Barat Kav. 31-33, Jakarta 12740, Indonesia',
    company: '<strong>PT. Equinox Bahari Utama<br/>Part of Equinox Shipping Group</strong>',
    logo: { src: 'logo.png', width: 80, height: 40 },
    socmed: 'ebu-cruise',
    website: 'https://cruise.equinoxshipping.co.id',
    complaint: true,
  },
  'ebu-marine': {
    label: 'EBU Marine',
    emailField: 'email1',
    emailDomain: '@equinoxshipping.co.id',
    tel: '+62 21 7918 7006-07',
    telLink: '+622179187006',
    address:
      '<strong>PT. Equinox Bahari Utama<br/>Part of Equinox Shipping Group</strong><br/>Globe Building 4<sup>th</sup> &amp; 5<sup>th</sup> Floor,<br/>Jl. Warung Jati Barat Kav. 31-33, Jakarta 12740, Indonesia',
    company: '<strong>PT. Equinox Bahari Utama<br/>Part of Equinox Shipping Group</strong>',
    logo: { src: 'logo.png', width: 80, height: 40 },
    socmed: 'ebu-marine',
    website: 'https://equinoxshipping.co.id',
    complaint: true,
  },
  bali: {
    label: 'EBU Bali',
    emailField: 'email1',
    emailDomain: '@equinoxshipping.co.id',
    tel: '+62 361 848 8001',
    telLink: '+623618488001',
    address:
      '<strong>PT. Equinox Bahari Utama<br/>Part of Equinox Shipping Group<br>Bali Branch</strong><br/>Gedung MNC Vision Lt. 2 Unit I, J and K,<br/>Jl. Diponegoro No.109, Dauh Puri Klod,<br/>Kec. Denpasar Barat, Kota Denpasar 80232<br/>Bali, Indonesia',
    company: '<strong>PT. Equinox Bahari Utama<br/>Part of Equinox Shipping Group</strong>',
    logo: { src: 'logo.png', width: 80, height: 40 },
    socmed: 'bali',
    website: 'https://cruise.equinoxshipping.co.id',
    complaint: true,
  },
  yogya: {
    label: 'EBU Yogya',
    emailField: 'email1',
    emailDomain: '@equinoxshipping.co.id',
    tel: '',
    telLink: '',
    address:
      '<strong>PT. Equinox Bahari Utama<br/>Part of Equinox Shipping Group<br>Yogyakarta Branch</strong><br/>Jl. Raya Solo Km 10,5, Kalasan<br/>Sleman, DI Yogyakarta 55571, Indonesia',
    company: '<strong>PT. Equinox Bahari Utama<br/>Part of Equinox Shipping Group</strong>',
    logo: { src: 'logo.png', width: 80, height: 40 },
    socmed: 'yogya',
    website: 'https://cruise.equinoxshipping.co.id',
    complaint: true,
  },
  esb: {
    label: 'ESB',
    emailField: 'email1',
    emailDomain: '@equinoxshipping.co.id',
    tel: '+62 21 7918 7006-07',
    telLink: '+622179187006',
    address:
      '<strong>Equinox Shipping Group</strong><br/>Globe Building 4<sup>th</sup> &amp; 5<sup>th</sup> Floor,<br/>Jl. Warung Jati Barat Kav. 31-33, Jakarta 12740, Indonesia',
    company: '<strong>Equinox Shipping Group</strong>',
    logo: { src: 'logo.png', width: 80, height: 40 },
    socmed: 'esb',
    website: 'https://equinoxshipping.co.id',
    complaint: true,
  },
  esb_operasional: {
    label: 'ESB Operasional',
    emailField: 'email1',
    emailDomain: '@equinoxshipping.co.id',
    tel: '+62 21 7918 7006-07',
    telLink: '+622179187006',
    address:
      '<strong>PT. Equinox Sentra Bahari<br/>Part of Equinox Shipping Group</strong><br/>Globe Building 4<sup>th</sup> &amp; 5<sup>th</sup> Floor,<br/>Jl. Warung Jati Barat Kav. 31-33, Jakarta 12740, Indonesia',
    company: '<strong>PT. Equinox Sentra Bahari<br/>Part of Equinox Shipping Group</strong>',
    logo: { src: 'logo.png', width: 80, height: 40 },
    socmed: 'esb',
    website: 'https://equinoxshipping.co.id',
    complaint: true,
  },
  belawan: {
    label: 'ESB Belawan',
    emailField: 'email1',
    emailDomain: '@equinoxshipping.co.id',
    tel: '+62 61 4206 9351',
    telLink: '+626142069351',
    address:
      '<strong>PT. Equinox Sentra Bahari<br/>Part of Equinox Shipping Group<br>Belawan Branch</strong><br/>Jl. Asahan No. 26 Lingkungan VI Belawan I, Medan Belawan, Kota Medan 20411, Sumatera Utara, Indonesia',
    company: '<strong>PT. Equinox Sentra Bahari<br/>Part of Equinox Shipping Group</strong>',
    logo: { src: 'logo.png', width: 80, height: 40 },
    socmed: 'esb',
    website: 'https://equinoxshipping.co.id',
    complaint: true,
  },
  ppe: {
    label: 'PPE',
    emailField: 'email1',
    emailDomain: '@equinoxshipping.co.id',
    tel: '+62 21 7918 7006-07',
    telLink: '+622179187006',
    address:
      '<strong>Equinox Shipping Group</strong><br/>Globe Building 4<sup>th</sup> &amp; 5<sup>th</sup> Floor,<br/>Jl. Warung Jati Barat Kav. 31-33, Jakarta 12740, Indonesia',
    company: '<strong>Equinox Shipping Group</strong>',
    logo: { src: 'logo.png', width: 80, height: 40 },
    socmed: 'default',
    website: 'https://equinoxshipping.co.id',
    complaint: true,
  },
  ppe_operasional: {
    label: 'PPE Operasional',
    emailField: 'email1',
    emailDomain: '@equinoxshipping.co.id',
    tel: '+62 21 7918 7006-07',
    telLink: '+622179187006',
    address:
      '<strong>PT. Perusahaan Pelayaran Equinox<br/>Part of Equinox Shipping Group</strong><br/>Globe Building 4<sup>th</sup> &amp; 5<sup>th</sup> Floor,<br/>Jl. Warung Jati Barat Kav. 31-33, Jakarta 12740, Indonesia',
    company: '<strong>PT. Perusahaan Pelayaran Equinox<br/>Part of Equinox Shipping Group</strong>',
    logo: { src: 'logo.png', width: 80, height: 40 },
    socmed: 'default',
    website: 'https://equinoxshipping.co.id',
    complaint: true,
  },
  psu: {
    label: 'PSU',
    emailField: 'email2',
    emailDomain: '@psu.co.id',
    tel: '+62 21 7918 7005',
    telLink: '+62 811 8757 093',
    address:
      '<strong>PT. Pesona Sentra Utama</strong><br/>Globe Building 6th Floor,<br/>Jl. Warung Jati Barat Kav. 31-33,<br/>Jakarta 12740, Indonesia',
    company: '<strong>PT. Pesona Sentra Utama</strong>',
    logo: { src: 'psu_logo.png', width: 80, height: 80 },
    socmed: 'none',
    website: 'https://psu.co.id',
    complaint: false,
  },
  env: {
    label: 'ENV',
    emailField: 'email4',
    emailDomain: '@equinoxventures.co.id',
    tel: '+62 21 7918 7005',
    telLink: '+622179187005',
    address:
      '<strong>PT. Equinox Nusantara Ventures</strong><br/>(a JV Company of FPSO Ventures Sdn Bhd &amp; PT. PP Equinox)<br/>Globe Building 3rd Floor,<br/>Jl. Warung Jati Barat Kav. 31-33,<br/>Jakarta 12740, Indonesia',
    company: '<strong>PT. Equinox Nusantara Ventures</strong>',
    logo: { src: 'env-logo.png', width: 100, height: 53 },
    socmed: 'none',
    website: '',
    complaint: false,
  },
}

export const ENTITY_LIST: Array<{ key: EntityKey; config: EntityConfig }> = (
  Object.keys(ENTITIES) as EntityKey[]
).map((key) => ({
  key,
  config: ENTITIES[key],
}))

/**
 * Social media links keyed by socmed group name.
 */
export const SOCMED: Record<SocmedGroup, string> = {
  default: `
        <a href="https://www.facebook.com/profile.php?id=100079480796984"><img style="padding-right:2px;" src="${IMG_BASE_URL}/fb.png" width="15" height="15" alt="Facebook" /></a>&nbsp;
        <a href="https://www.instagram.com/equinox.shipping.group/"><img style="padding-right:2px;" src="${IMG_BASE_URL}/ig.png" width="15" height="15" alt="Instagram" /></a>&nbsp;
        <a href="https://www.linkedin.com/company/equinoxshippinggroup/"><img style="padding-right:2px;" src="${IMG_BASE_URL}/in.png" width="15" height="15" alt="LinkedIn" /></a>&nbsp;
    `,
  'ebu-cruise': `
        <a href="https://www.facebook.com/EquinoxBahariUtamaCruise"><img style="padding-right:2px;" src="${IMG_BASE_URL}/fb.png" width="15" height="15" alt="Facebook" /></a>&nbsp;
        <a href="https://www.instagram.com/ebu.cruise/"><img style="padding-right:2px;" src="${IMG_BASE_URL}/ig.png" width="15" height="15" alt="Instagram" /></a>&nbsp;
        <a href="https://www.linkedin.com/company/equinox-bahari-utama/"><img style="padding-right:2px;" src="${IMG_BASE_URL}/in.png" width="15" height="15" alt="LinkedIn" /></a>&nbsp;
        <a href="https://www.youtube.com/@equinoxshippinggroup"><img style="padding-right:2px;" src="${IMG_BASE_URL}/yt.png" width="15" height="15" alt="YouTube" /></a>&nbsp;
    `,
  'ebu-marine': `
        <a href="https://www.facebook.com/PT.EquinoxBahariUtama"><img style="padding-right:2px;" src="${IMG_BASE_URL}/fb.png" width="15" height="15" alt="Facebook" /></a>&nbsp;
        <a href="https://www.instagram.com/equinox.bahari.utama/"><img style="padding-right:2px;" src="${IMG_BASE_URL}/ig.png" width="15" height="15" alt="Instagram" /></a>&nbsp;
        <a href="https://www.linkedin.com/company/equinox-bahari-utama/"><img style="padding-right:2px;" src="${IMG_BASE_URL}/in.png" width="15" height="15" alt="LinkedIn" /></a>&nbsp;
        <a href="https://www.youtube.com/@equinoxshippinggroup"><img style="padding-right:2px;" src="${IMG_BASE_URL}/yt.png" width="15" height="15" alt="YouTube" /></a>&nbsp;
    `,
  bali: `
        <a href="https://www.facebook.com/EquinoxBahariUtamaCruise"><img style="padding-right:2px;" src="${IMG_BASE_URL}/fb.png" width="15" height="15" alt="Facebook" /></a>&nbsp;
        <a href="https://www.instagram.com/ebu.cruise/"><img style="padding-right:2px;" src="${IMG_BASE_URL}/ig.png" width="15" height="15" alt="Instagram" /></a>&nbsp;
        <a href="https://www.linkedin.com/company/equinox-bahari-utama/"><img style="padding-right:2px;" src="${IMG_BASE_URL}/in.png" width="15" height="15" alt="LinkedIn" /></a>&nbsp;
        <a href="https://www.youtube.com/@equinoxshippinggroup"><img style="padding-right:2px;" src="${IMG_BASE_URL}/yt.png" width="15" height="15" alt="YouTube" /></a>&nbsp;
    `,
  yogya: `
        <a href="https://www.facebook.com/EquinoxBahariUtamaCruise"><img style="padding-right:2px;" src="${IMG_BASE_URL}/fb.png" width="15" height="15" alt="Facebook" /></a>&nbsp;
        <a href="https://www.instagram.com/ebu.cruise/"><img style="padding-right:2px;" src="${IMG_BASE_URL}/ig.png" width="15" height="15" alt="Instagram" /></a>&nbsp;
        <a href="https://www.linkedin.com/company/equinox-bahari-utama/"><img style="padding-right:2px;" src="${IMG_BASE_URL}/in.png" width="15" height="15" alt="LinkedIn" /></a>&nbsp;
        <a href="https://www.youtube.com/@equinoxshippinggroup"><img style="padding-right:2px;" src="${IMG_BASE_URL}/yt.png" width="15" height="15" alt="YouTube" /></a>&nbsp;
    `,
  esb: `
        <a href="https://www.facebook.com/EquinoxSentraBahari/"><img style="padding-right:2px;" src="${IMG_BASE_URL}/fb.png" width="15" height="15" alt="Facebook" /></a>&nbsp;
        <a href="https://www.instagram.com/equinox.sentra.bahari/"><img style="padding-right:2px;" src="${IMG_BASE_URL}/ig.png" width="15" height="15" alt="Instagram" /></a>&nbsp;
        <a href="https://www.linkedin.com/company/equinoxshippinggroup/"><img style="padding-right:2px;" src="${IMG_BASE_URL}/in.png" width="15" height="15" alt="LinkedIn" /></a>&nbsp;
    `,
  none: '',
}

/**
 * Resolve entity config from a key. Falls back to ESB config for unknown keys.
 */
export function getEntityConfig(entity: EntityKey | string): EntityConfig {
  if (entity in ENTITIES) {
    return ENTITIES[entity as EntityKey]
  }
  return ENTITIES.esb
}

/**
 * Format a mobile number (digits only) into +62 xxx xxxx xxxx style.
 */
export function formatMobile(raw: string): string {
  const digits = raw.replace(/[^0-9]+/g, '')
  if (!digits) return ''
  const part1 = digits.slice(0, 3)
  const part2 = digits.length > 10 ? digits.slice(3, 7) : digits.slice(3, 6)
  const part3 = digits.length > 10 ? digits.slice(7) : digits.slice(6)
  return ['+62', part1, part2, part3].filter(Boolean).join(' ')
}
