// One place for facts shown on the site. Change here, it changes everywhere.
export const SITE_URL = 'https://www.zenotech.app';
export const WHATSAPP_NUMBER = '919891906621';
export const EMAIL = 'raviiktyagi@alphatronix.in';
export const COMPANY = 'Alphatronix Private Limited';
// Paste the YouTube channel or playlist link here. While empty, the link stays hidden.
export const TRAINING_URL = '';

export const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const leadMessage = ({ name, company, city }) =>
  `Hi, I'm ${name} from ${company}${city ? `, ${city}` : ''}. I'd like to see a ZENO demo.`;

export const GENERAL_MESSAGE = 'Hi, I run an HVAC contracting business and want to know more about ZENO.';

// YouTube video ids (the part after watch?v=). While empty, the video stays hidden.
export const VIDEOS = {
  home: '',        // 90-second story film
  boq: '',         // 45-second BOQ screen recording
  technician: '',  // 30-second technician video
};

// Shown in the footer. Add 'DPIIT recognised startup' only when the Certificate of Recognition is in hand.
export const TRUST = ['MSME registered.'];
