import { categories, serviceArt, services } from './catalog.js';

// Keep links to the tools and games on the former one-page site working.
const legacyPlayLinks = new Set(['#hero-color-tools', '#playground', '#mini-arcade']);
function openLegacySection() {
  if (legacyPlayLinks.has(location.hash)) location.replace('play.html' + location.hash);
  if (location.hash === '#about') location.replace('#contact');
}
openLegacySection();
window.addEventListener('hashchange', openLegacySection);

const $ = (selector) => document.querySelector(selector);
const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>';
const whatsappBase = 'https://wa.me/919486162549?text=';

const nav = $('#nav');
const menu = $('.menu-toggle');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
  nav.classList.toggle('is-open', open);
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width: 820px)').addEventListener('change', () => setMenu(false));

const search = $('#service-search');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const emptyState = $('#empty-state');
const grid = $('#service-grid');
const resultCount = $('#result-count');
let category = 'all';

const serviceById = new Map(services.map((service) => [service.id, service]));
const searchableText = new Map(services.map((service) => [
  service.id,
  [service.title, service.short, service.aliases, categories[service.category], ...service.options].join(' ').normalize('NFC').toLowerCase(),
]));

function renderCatalogue() {
  const terms = search.value.normalize('NFC').toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matching = services.filter((service) =>
    (category === 'all' || service.category === category) &&
    terms.every((term) => searchableText.get(service.id).includes(term)),
  );
  grid.innerHTML = matching.map((service) => `
    <article class="service-card">
      <div class="service-art">${serviceArt(service.id)}</div>
      <div class="service-copy">
        <span class="service-tag">${categories[service.category]}</span>
        <h3>${service.title}</h3>
        <p>${service.short}</p>
        <button class="text-link" type="button" data-service="${service.id}" aria-label="View sample and options for ${service.title}">View sample ${arrow}</button>
      </div>
    </article>
  `).join('');
  resultCount.textContent = `${matching.length} ${matching.length === 1 ? 'service' : 'services'}`;
  emptyState.hidden = matching.length !== 0;
}

function selectCategory(next) {
  category = next;
  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  }
  renderCatalogue();
}

for (const button of filterButtons) {
  button.addEventListener('click', () => selectCategory(button.dataset.filter));
}
search.addEventListener('input', renderCatalogue);
$('#clear-search').addEventListener('click', () => {
  search.value = '';
  selectCategory('all');
  search.focus();
});
renderCatalogue();

const dialog = $('#service-dialog');
const dialogGallery = $('#dialog-gallery');
let activeService;
grid.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-service]');
  if (!button) return;
  activeService = serviceById.get(button.dataset.service);
  $('#dialog-art').innerHTML = serviceArt(activeService.id);
  $('#dialog-category').textContent = `${categories[activeService.category]} · Illustrative sample`;
  $('#dialog-title').textContent = activeService.title;
  $('#dialog-description').textContent = activeService.description;
  $('#dialog-options').replaceChildren(...activeService.options.map((option) => {
    const item = document.createElement('li');
    item.textContent = option;
    return item;
  }));
  dialogGallery.hidden = !activeService.gallery;
  if (activeService.gallery) dialogGallery.href = activeService.gallery;
  else dialogGallery.removeAttribute('href');
  dialog.showModal();
});
$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

const quoteForm = $('#quote-form');
const quoteReview = $('#quote-review');
const quoteService = $('#quote-service');
const quoteSize = $('#quote-size');
const messagePreview = $('#message-preview');
const copyStatus = $('#copy-status');

for (const service of services) {
  quoteService.add(new Option(service.title, service.id), quoteService.options.length - 1);
}

function showQuoteForm() {
  quoteReview.hidden = true;
  quoteForm.hidden = false;
  copyStatus.textContent = '';
}

function startQuote(service, size) {
  showQuoteForm();
  quoteService.value = service;
  if (size !== undefined) quoteSize.value = size;
  const section = $('#quote');
  if (location.hash !== '#quote') history.pushState(null, '', '#quote');
  section.scrollIntoView({ block: 'start' });
  quoteService.focus({ preventScroll: true });
}

$('#dialog-quote').addEventListener('click', () => {
  dialog.close();
  startQuote(activeService.id);
});

quoteForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(quoteForm);
  const serviceName = quoteService.selectedOptions[0].textContent;
  const lines = ['Hello JAK Designs, I’d like a print quote.', '', `Service: ${serviceName}`];
  for (const [key, label] of [['quantity', 'Quantity'], ['size', 'Finished size'], ['details', 'Details']]) {
    const value = data.get(key).trim();
    if (value) lines.push(`${label}: ${value}`);
  }
  const message = lines.join('\n');
  messagePreview.value = message;
  $('#whatsapp-message').href = whatsappBase + encodeURIComponent(message);
  quoteForm.hidden = true;
  quoteReview.hidden = false;
  $('#review-title').focus();
});

$('#edit-message').addEventListener('click', () => {
  showQuoteForm();
  quoteService.focus();
});

$('#copy-message').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(messagePreview.value);
    copyStatus.textContent = 'Message copied.';
  } catch {
    messagePreview.focus();
    messagePreview.select();
    copyStatus.textContent = 'Message selected. Use your device’s Copy command.';
  }
});

const areaForm = $('#area-form');
const widthInput = $('#area-width');
const heightInput = $('#area-height');
const unitInput = $('#area-unit');
const areaOutput = $('#area-result');
const unitToFeet = { ft: 1, in: 1 / 12, cm: 1 / 30.48 };
const areaNumber = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });
const sizeNumber = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 4, useGrouping: false });

function areaLabel() {
  if (!widthInput.validity.valid || !heightInput.validity.valid) return '';
  const factor = unitToFeet[unitInput.value];
  const area = widthInput.valueAsNumber * heightInput.valueAsNumber * factor ** 2;
  return area < 0.01 ? '< 0.01 sq ft' : `${areaNumber.format(area)} sq ft`;
}

areaForm.addEventListener('input', () => {
  areaOutput.textContent = areaLabel() || 'Enter a valid size';
});
areaForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const width = sizeNumber.format(widthInput.valueAsNumber);
  const height = sizeNumber.format(heightInput.valueAsNumber);
  startQuote('flex', `${width} × ${height} ${unitInput.value} (${areaLabel()})`);
});
