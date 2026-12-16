export type EntityKey =
  | 'mgt'
  | 'ebu-cruise'
  | 'ebu-marine'
  | 'bali'
  | 'yogya'
  | 'esb'
  | 'esb_operasional'
  | 'belawan'
  | 'ppe'
  | 'ppe_operasional'
  | 'psu'
  | 'env'

export type EmailField = 'email1' | 'email2' | 'email3' | 'email4'

export type SocmedGroup =
  | 'default'
  | 'ebu-cruise'
  | 'ebu-marine'
  | 'bali'
  | 'yogya'
  | 'esb'
  | 'none'

export interface LogoConfig {
  src: string
  width: number
  height: number
}

export interface EntityConfig {
  label: string
  emailField: EmailField
  emailDomain: string
  tel: string
  telLink: string
  address: string
  company: string
  logo: LogoConfig
  socmed: SocmedGroup
  website: string
  complaint: boolean
}

export interface SignatureFormData {
  fullname: string
  designation: string
  entity: EntityKey | ''
  emailUser: string
  mobile: string
}

export interface GeneratedSignature {
  fullname: string
  designation: string
  email: string
  tel: string
  mobile: string
  companyHtml: string
  websiteUrl: string
  hasEmergency: boolean
  emergencyNumber: string
  htmlDocument: string
  previewHtml: string
  mobileHtml: string
  mobilePlainText: string
}
