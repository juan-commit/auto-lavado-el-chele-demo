// Completar con datos verificados del negocio antes de compartir una demo.
const modernBusiness = {
  name: 'Auto Lavado El Chele',
  countryCode: '505',
  localPhoneLength: 8,
  address: 'Calle El Limón, frente a Baho Vilma, Masaya. Referencia de FindGlocal. Confirmá la entrada antes de viajar.',
  phone: '',
  facebook: 'https://www.facebook.com/103308045564469/',
  tiktok: '',
  directions: 'https://www.google.com/maps/search/?api=1&query=Calle+El+Limon+Masaya+Nicaragua',
  mapEmbed: '',
};

document.querySelectorAll('[data-contact]').forEach(link => {
  const field = link.dataset.contact;
  const value = modernBusiness[field];
  if (!value) return;
  link.href = field === 'phone' ? 'tel:' + value : value;
  link.hidden = false;
});

const businessAddress = document.getElementById('business-address');
if (businessAddress && modernBusiness.address) {
  businessAddress.textContent = modernBusiness.address;
}

const businessMap = document.getElementById('business-map');
if (businessMap && modernBusiness.mapEmbed) {
  businessMap.src = modernBusiness.mapEmbed;
  businessMap.hidden = false;
}
