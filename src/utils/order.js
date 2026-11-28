import { CONTACT } from '../data/site';

export const formatPrice = (value) =>
  `${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so‘m`;

/**
 * Buyurtmalar faqat admin bilan shaxsiy chatga yuboriladi.
 * Kanal havolasidan foydalanilmaydi.
 */
export const buildTelegramUrl = (message) =>
  `${CONTACT.telegramAdminHref}?text=${encodeURIComponent(message)}`;

export const buildProductOrderMessage = (product) =>
  [
    'Assalomu alaykum! ZUNO TOYS saytidan buyurtma bermoqchiman.',
    '',
    `Mahsulot: ${product.name}`,
    `Narxi: ${formatPrice(product.price)}`,
    '',
    'Mahsulotni buyurtma qilish bo‘yicha ma\'lumot bersangiz.',
  ].join('\n');

export const buildGeneralOrderMessage = () =>
  [
    'Assalomu alaykum! ZUNO TOYS saytidan buyurtma bermoqchiman.',
    '',
    'Mahsulot: ',
    'Narxi: ',
    '',
    'Mahsulotni buyurtma qilish bo‘yicha ma\'lumot bersangiz.',
  ].join('\n');

export const openTelegram = (message) => {
  window.open(buildTelegramUrl(message), '_blank', 'noopener,noreferrer');
};

export const orderProduct = (product) => openTelegram(buildProductOrderMessage(product));

export const orderFromCatalog = () => openTelegram(buildGeneralOrderMessage());

export const askAboutDelivery = () =>
  openTelegram('Assalomu alaykum! Yetkazib berish shartlari haqida ma’lumot bera olasizmi?');
