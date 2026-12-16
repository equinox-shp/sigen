import {
  COMPLAINT_URL,
  DEFAULT_WEBSITE_URL,
  EMERGENCY_NUMBER,
  EMERGENCY_USERS,
  IMG_BASE_URL,
  SOCMED,
  formatMobile,
  getEntityConfig,
} from '@/data/entities'
import type { GeneratedSignature, SignatureFormData } from '@/types/signature'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function toTitleCase(value: string): string {
  return value.trim().replace(/(^|\s)\S/g, (char) => char.toUpperCase())
}

function stripTagsToLines(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .trim()
}

export function generateSignature(form: SignatureFormData): GeneratedSignature {
  const cfg = getEntityConfig(form.entity || 'esb')

  const emailUser = form.emailUser.trim().toLowerCase()
  const email = emailUser ? `${emailUser}${cfg.emailDomain}` : ''
  const fullname = toTitleCase(form.fullname)
  const designation = form.designation.trim()
  const mobile = formatMobile(form.mobile)

  const safeFullname = escapeHtml(fullname)
  const safeDesignation = escapeHtml(designation)
  const safeEmail = escapeHtml(email)
  const safeMobile = escapeHtml(mobile)
  const safeTel = escapeHtml(cfg.tel)
  const safeTelLink = escapeHtml(cfg.telLink)

  const logoHtml = `<img src="${IMG_BASE_URL}/${cfg.logo.src}" width="${cfg.logo.width}" height="${cfg.logo.height}" alt="" />`

  const websiteHtml = cfg.website
    ? `<a href="${escapeHtml(cfg.website)}"><img style="padding-right:2px;" src="${IMG_BASE_URL}/web.png" width="15" height="15" alt="" /></a>`
    : ''

  const complaintHtml = cfg.complaint
    ? `<a href="${COMPLAINT_URL}" style="text-decoration:none; color:#006633;">Complaint Form</a>`
    : ''

  const socmedHtml = SOCMED[cfg.socmed] ?? ''

  const hasEmergency = EMERGENCY_USERS.includes(emailUser)
  const emergencyLink = EMERGENCY_NUMBER.replace(/\s+/g, '')
  const emergencyHtml = hasEmergency
    ? `<br/><img style="padding-right:2px;" src="${IMG_BASE_URL}/sphone.png" width="12" height="12" alt="" />&nbsp;&nbsp;` +
      `<a href="tel:${emergencyLink}" style="text-decoration:none; color:#006633;">${EMERGENCY_NUMBER}</a> ` +
      `<span style="color:#CC0000;">(emergency only)</span>`
    : ''

  const emergencyMobileHtml = hasEmergency
    ? `<b>M </b>${EMERGENCY_NUMBER} (emergency only)<br>`
    : ''

  const bodyInnerHtml = `<div>
  <p style="font-family: Calibri, Arial, Helvetica, sans-serif;">
    <span style="font-size:11pt; color:#1F4E78">With best regards,</span><br>&nbsp;
  </p>
  <p style="font-family: Calibri, Arial, Helvetica, sans-serif;">
    <table width="500" border="0" cellspacing="0" cellpadding="0">
      <tr>
        <td width="510">
          <table width="510" border="0" cellpadding="0" cellspacing="0">
            <tbody>
              <tr>
                <td style="border-bottom:#999 solid 1px; padding-bottom:15px;" colspan="2">
                  ${logoHtml}
                </td>
              </tr>
              <tr>
                <!-- Left column: name, designation, contact details -->
                <td width="250" valign="top" style="background-color:#fff; padding-left:10px; padding-top:15px; padding-bottom:5px;">
                  <table width="100%" border="0" align="center" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="line-height:15px;">
                        <p style="font-family: Calibri, Arial, Helvetica, sans-serif; margin:0; padding:0; font-size:11pt; color:#006633; font-weight:bold;">${safeFullname}</p>
                        <p style="font-family: Calibri, Arial, Helvetica, sans-serif; margin:0; padding:0; font-size:10pt; color:#006633;">${safeDesignation}</p>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding-top:10px;">
                        <table style="font-family: Calibri, Arial, Helvetica, sans-serif; font-size:10pt; color:#006633; line-height:15px;" width="100%" border="0" cellspacing="0" cellpadding="0">
                          <tr>
                            <td style="padding:0;">
                              <img style="padding-right:2px;" src="${IMG_BASE_URL}/mail.png" width="12" height="12" alt="" />&nbsp;&nbsp;<a href="mailto:${safeEmail}" style="color:#006633; text-decoration:none;">${safeEmail}</a><br/>
                              <img style="padding-right:2px;" src="${IMG_BASE_URL}/phone.png" width="12" height="12" alt="" />&nbsp;&nbsp;<a href="tel:${safeTelLink}" style="text-decoration:none; color:#006633;">${safeTel}</a><br/>
                              <img style="padding-right:2px;" src="${IMG_BASE_URL}/sphone.png" width="12" height="12" alt="" />&nbsp;&nbsp;<a href="tel:${safeMobile}" style="text-decoration:none; color:#006633;">${safeMobile}</a>
                              ${emergencyHtml}
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>

                <!-- Right column: address, social media, complaint form -->
                <td valign="top" style="background-color:#fff; padding-left:20px; padding-top:15px; padding-bottom:5px;">
                  <table style="font-family: Calibri, Arial, Helvetica, sans-serif; font-size:10pt; color:#006633; line-height:15px;" width="100%" border="0" cellspacing="0" cellpadding="0">
                    <tr>
                      <td>${cfg.address}</td>
                    </tr>
                    <tr>
                      <td style="padding-top:10px; padding-bottom:10px;">
                        ${socmedHtml}
                        ${websiteHtml}
                      </td>
                    </tr>
                    <tr>
                      <td style="font-size:9pt; color:#006633;">${complaintHtml}</td>
                    </tr>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        </td>
      </tr>
      <tr>
        <td>
          <img width="500" height="61" src="${IMG_BASE_URL}/footer.png" style="margin-top:10px;" alt="Our Values">
        </td>
      </tr>
    </table>
  </p>
</div>`

  const htmlDocument = `<html xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=windows-1252">
</head>
<body>
${bodyInnerHtml}
</body>
</html>`

  const effectiveWebsite = cfg.website || DEFAULT_WEBSITE_URL
  const mobileHtml = [
    'With best regards,<br><br>',
    `${safeFullname}<br>`,
    `${safeDesignation}<br>`,
    '<br>',
    `${cfg.company}<br>`,
    `<b>E</b> ${safeEmail}<br>`,
    `<b>T</b> ${safeTel}<br>`,
    `<b>M</b> ${safeMobile}<br>`,
    emergencyMobileHtml,
    `<b>W</b> ${escapeHtml(effectiveWebsite)}`,
  ].join('\n')

  const mobilePlainLines = [
    'With best regards,',
    '',
    fullname,
    designation,
    '',
    stripTagsToLines(cfg.company),
    `E ${email}`,
    `T ${cfg.tel}`,
    `M ${mobile}`,
    ...(hasEmergency ? [`M ${EMERGENCY_NUMBER} (emergency only)`] : []),
    `W ${effectiveWebsite}`,
  ]

  return {
    fullname,
    designation,
    email,
    tel: cfg.tel,
    mobile,
    companyHtml: cfg.company,
    websiteUrl: effectiveWebsite,
    hasEmergency,
    emergencyNumber: EMERGENCY_NUMBER,
    htmlDocument: htmlDocument.trim(),
    previewHtml: bodyInnerHtml.trim(),
    mobileHtml,
    mobilePlainText: mobilePlainLines.join('\n'),
  }
}
