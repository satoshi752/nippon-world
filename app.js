import { locales } from './locales.js';
import { voicesAnime } from './voices-anime.js';
import { travelContent } from './travel-content.js?v=20261223-2';
import { destinationData } from './destination-data.js?v=20261223-2';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const KEYS = { lang: 'nippon-language-v1', route: 'nippon-route-v1', checks: 'nippon-checklist-v1', currency: 'nippon-currency-v1', rate: 'nippon-rate-v1', days: 'nippon-days-v1', places: 'nippon-saved-places-v1', trip: 'nippon-shared-trip-v1' };
const stored = (key, fallback) => { try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); } catch { return fallback; } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} if ([KEYS.route, KEYS.checks, KEYS.currency, KEYS.rate, KEYS.days, KEYS.places].includes(key)) queueSharedSync(); };
const SUPABASE_URL = 'https://bguvdpxhgdyadnppyfcx.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_wOpNQ-Bhaw6g9N4_YpRGHA_ebrqQFAI';
const imageUrl = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const localeFromBrowser = () => { const code = (navigator.language || 'ru').slice(0, 2).toLowerCase(); return locales[code] ? code : 'en'; };
let language = stored(KEYS.lang, null) || localeFromBrowser();
let copy = locales[language] || locales.en;
let extraCopy = voicesAnime[language] || voicesAnime.en;
let guideCopy = travelContent[language] || travelContent.en;
let selectedSeason = currentSeason();
let selectedCityId = 'tokyo';
let selectedRegion = 'all';
let selectedEra = 2;
let selectedFood = 0;
let selectedVoice = 'miyazaki';
let selectedAnime = 0;
let route = stored(KEYS.route, []);
if (!Array.isArray(route)) route = [];
let completed = stored(KEYS.checks, []);
if (!Array.isArray(completed)) completed = [];
let budgetCurrency = stored(KEYS.currency, 'JPY');
let exchangeRate = Number(stored(KEYS.rate, 1)) || 1;
let tripDays = Number(stored(KEYS.days, 7)) || 7;
let savedPlaces = stored(KEYS.places, []);
if (!Array.isArray(savedPlaces)) savedPlaces = [];
let selectedGuideTopic = 'transport';
let sharedTripId = stored(KEYS.trip, null);
let sharedUpdatedAt = null;
let cloudSyncTimer = null;
let cloudPollTimer = null;
let cloudBusy = false;
let applyingCloud = false;
let toastTimer;

function currentSeason() {
  const month = new Date().getMonth();
  if ([2, 3, 4].includes(month)) return 'spring';
  if ([5, 6, 7].includes(month)) return 'summer';
  if ([8, 9, 10].includes(month)) return 'autumn';
  return 'winter';
}
function localizedDate(date) {
  const parsed = String(date).includes('T') ? new Date(date) : new Date(`${date}T12:00:00Z`);
  return new Intl.DateTimeFormat(language === 'ja' ? 'ja-JP' : language === 'ru' ? 'ru-RU' : 'en-US', { year:'numeric', month:'short', day:'numeric', timeZone:'UTC' }).format(parsed);
}
function stopQuery(value) { return value.replace(/^[^:：]+[:：]\s*/, '').replace(/[.!。].*$/, '').trim(); }
function mapSearch(query) { return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`; }
function mapDirections(origin, destination) { return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=transit`; }
function formatNumber(number, options = {}) {
  const locale = language === 'ja' ? 'ja-JP' : language === 'ru' ? 'ru-RU' : 'en-US';
  return new Intl.NumberFormat(locale, options).format(number);
}
function money(amount, currency = budgetCurrency) {
  const value = currency === 'JPY' ? amount : amount / exchangeRate;
  const locale = language === 'ja' ? 'ja-JP' : language === 'ru' ? 'ru-RU' : 'en-US';
  return new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: currency === 'JPY' ? 0 : 0 }).format(value);
}
function t(path) {
  return path.split('.').reduce((value, key) => value?.[key], copy) ?? path.split('.').reduce((value, key) => value?.[key], extraCopy) ?? path.split('.').reduce((value, key) => value?.[key], guideCopy) ?? path;
}
function applyStaticTranslations() {
  $$('[data-t]').forEach(node => { node.textContent = t(node.dataset.t); });
  $$('[data-t-html]').forEach(node => { node.innerHTML = t(node.dataset.tHtml); });
  $$('[data-aria-t]').forEach(node => { node.setAttribute('aria-label', t(node.dataset.ariaT)); });
  $$('[data-alt-t]').forEach(node => { node.alt = t(node.dataset.altT); });
  $('#languageSelect').value = language;
  $('#languageSelect').setAttribute('aria-label', t('nav.language'));
  $$('[data-guide-nav]').forEach(node => { node.textContent = guideCopy.nav; });
  $('#guideOverline').textContent = guideCopy.guide.overline;
  $('#guideTitle').textContent = guideCopy.guide.title;
  $('#guideIntro').textContent = guideCopy.guide.body;
  $('#guideTopics').setAttribute('aria-label', guideCopy.guide.select);
  $('#savedPlacesTitle').textContent = language === 'ja' ? '保存した場所' : language === 'en' ? 'Saved places' : 'Сохранённые места';
  $('#shareRoute').textContent = sharedTripId ? destinationData.labels[language].syncCopy : destinationData.labels[language].syncCreate;
  $('#syncState').textContent = sharedTripId ? destinationData.labels[language].sync : '';
  $('#syncHelp').textContent = sharedTripId ? destinationData.labels[language].syncHelp : '';
  document.documentElement.lang = copy.code;
  document.title = copy.metaTitle;
  $('meta[name="description"]').content = copy.metaDescription;
  $('meta[property="og:title"]').content = copy.metaTitle;
  $('meta[property="og:description"]').content = copy.metaDescription;
  const skip = $('.skip-link');
  skip.textContent = t('nav.skip');
  $('#siteSearch').placeholder = language === 'ja' ? '東京、抹茶、秋…' : language === 'en' ? 'Tokyo, matcha, autumn…' : 'Токио, матча, осень…';
  $('#menuToggle').setAttribute('aria-label', t('nav.menu'));
  $('#searchOpen').setAttribute('aria-label', t('nav.search'));
  $('#mobileNav').setAttribute('aria-label', t('nav.menu'));
  $('#galleryClose').setAttribute('aria-label', t('culture.closeGallery'));
  $('#galleryPrev').setAttribute('aria-label', t('culture.previousImage'));
  $('#galleryNext').setAttribute('aria-label', t('culture.nextImage'));
  $('#mobileNav').classList.remove('open');
  $('#menuToggle').setAttribute('aria-expanded', 'false');
}

function renderSeasons() {
  const names = { spring: t('seasons.spring'), summer: t('seasons.summer'), autumn: t('seasons.autumn'), winter: t('seasons.winter') };
  $('#seasonTabs').innerHTML = copy.seasonsData.map((item, index) => `<button class="season-tab ${item.key === selectedSeason ? 'active' : ''}" type="button" role="tab" aria-selected="${item.key === selectedSeason}" aria-controls="seasonFeature" data-season="${item.key}"><span>${escapeHTML(names[item.key])}</span><span>0${index + 1}</span></button>`).join('');
  const item = copy.seasonsData.find(value => value.key === selectedSeason) || copy.seasonsData[0];
  $('#seasonFeature').innerHTML = `<img src="${imageUrl(item.img, 1500)}" alt="${escapeHTML(t('seasons.imageAlt'))}" loading="eager"><div class="season-copy"><span class="eyebrow light-eyebrow">${escapeHTML(t('seasons.place'))}</span><h3 class="season-place">${escapeHTML(item.place)}</h3><p class="season-summary">${escapeHTML(item.summary)}</p><a class="season-explore" href="#discover"><span>${escapeHTML(t('seasons.explore'))}</span><span aria-hidden="true">↘</span></a><div class="season-meta">${escapeHTML(item.time)}</div></div>`;
  $('#seasonCurrent').textContent = names[selectedSeason];
}

function findCity(id) { return copy.cities.find(city => city.id === id) || copy.cities[0]; }
function addCity(id) {
  if (!route.includes(id)) {
    route = [...route, id];
    write(KEYS.route, route);
    renderPlanner();
    showToast(t('planner.save'));
  }
  renderMap();
}
function renderMap() {
  const markers = $('#mapMarkers');
  const regions = [...new Set(copy.cities.map(city => city.region))];
  $('#regionFilter').innerHTML = `<option value="all">${escapeHTML(t('map.allRegions'))}</option>${regions.map(region => `<option value="${escapeHTML(region)}">${escapeHTML(region)}</option>`).join('')}`;
  $('#regionFilter').value = regions.includes(selectedRegion) ? selectedRegion : 'all';
  selectedRegion = $('#regionFilter').value;
  if (markers) {
    markers.innerHTML = copy.cities.filter(city => selectedRegion === 'all' || city.region === selectedRegion).map(city => {
      const x = city.x * 7.6, y = city.y * 5.2;
      const offsetX = city.x > 62 ? -7 : 8;
      const anchor = city.x > 62 ? 'end' : 'start';
      return `<g class="map-marker ${city.id === selectedCityId ? 'active' : ''}" data-city="${city.id}" tabindex="0" role="button" aria-label="${escapeHTML(city.name)}"><circle class="marker-halo" cx="${x}" cy="${y}" r="10"></circle><circle class="marker-dot" cx="${x}" cy="${y}" r="3.5"></circle><text x="${x + offsetX}" y="${y - 10}" text-anchor="${anchor}">${escapeHTML(city.name)}</text></g>`;
    }).join('');
    $$('.map-marker', markers).forEach(marker => {
      marker.addEventListener('click', () => selectCity(marker.dataset.city));
      marker.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); selectCity(marker.dataset.city); } });
    });
  }
  const city = findCity(selectedCityId);
  const details = guideCopy.cityDetails[city.id];
  const facts = destinationData.cities[city.id];
  const included = route.includes(city.id);
  const labels = destinationData.labels[language];
  $('#cityPanel').innerHTML = `<div class="city-photo"><img src="${imageUrl(city.img, 850)}" alt="${escapeHTML(city.name)} — ${escapeHTML(city.region)}" loading="lazy"><span class="city-photo-label">${escapeHTML(city.region)} · ${escapeHTML(t('map.prefecture'))}</span></div><div class="city-info"><div class="city-topline"><span class="city-region">${escapeHTML(t('map.region'))} · ${escapeHTML(city.region)}</span><span class="city-jp" lang="ja">${escapeHTML(city.jp)}</span></div><h3>${escapeHTML(city.name)}</h3><span class="city-type">${escapeHTML(city.type)}</span><p>${escapeHTML(city.text)}</p><div class="city-actions"><button class="city-add" type="button" data-add-city="${city.id}" aria-pressed="${included}"><span>${escapeHTML(included ? t('map.added') : t('map.add'))}</span><span aria-hidden="true">${included ? '✓' : '+'}</span></button><span class="city-distance">${escapeHTML(t('map.distance'))} ${escapeHTML(city.dist)}</span></div></div><section class="city-notes"><div class="city-notes-head"><span class="eyebrow dark-eyebrow">${escapeHTML(guideCopy.cities)}</span><h4>${escapeHTML(guideCopy.areas)} · ${escapeHTML(details.areas)}</h4></div><div class="city-day"><span class="city-note-label">${escapeHTML(guideCopy.route)}</span><ol>${details.day.map((stop, index) => { const key = `${city.id}-${index}`; const saved = savedPlaces.includes(key); const plan = destinationData.routes[city.id]; const point = plan?.stops[index]; const destination = point?.[0] || `${stopQuery(stop)}, ${city.name}, Japan`; const origin = index === 0 ? (plan?.origin || `${facts.place[language]}, ${city.name}`) : (plan?.stops[index - 1]?.[0] || `${stopQuery(details.day[index - 1])}, ${city.name}, Japan`); const duration = point ? `${point[2]} ${labels.minutes}` : ''; return `<li><div class="city-route-stop"><div class="route-stop-meta"><span>${escapeHTML(labels.stopTime)} · ${escapeHTML(point?.[1] || '')}</span><span>${escapeHTML(labels.onSite)} · ${escapeHTML(duration)}</span></div><p>${escapeHTML(stop)}</p><a class="route-directions" href="${escapeHTML(mapDirections(origin, destination))}" target="_blank" rel="noopener noreferrer">${escapeHTML(labels.directions)} ↗</a></div><button type="button" data-save-place="${key}" aria-pressed="${saved}" title="${escapeHTML(saved ? guideCopy.savedPlace : guideCopy.savePlace)}">${saved ? '✓' : '+'}<span>${escapeHTML(saved ? guideCopy.savedPlace : guideCopy.savePlace)}</span></button></li>`; }).join('')}</ol><p class="live-map-note">${escapeHTML(labels.mapTime)}</p></div><div class="city-note-pair"><div><span class="city-note-label">${escapeHTML(guideCopy.season)}</span><p>${escapeHTML(details.season)}</p></div><div><span class="city-note-label">${escapeHTML(guideCopy.local)}</span><p>${escapeHTML(details.local)}</p></div></div><a class="city-source" href="${escapeHTML(details.source)}" target="_blank" rel="noopener noreferrer">${escapeHTML(guideCopy.source)} ↗</a><section class="place-facts"><div class="place-facts-top"><div><span class="city-note-label">${escapeHTML(labels.verified)} · ${escapeHTML(localizedDate(destinationData.updatedAt))}</span><h4>${escapeHTML(facts.place[language])}</h4></div><a href="${escapeHTML(facts.source)}" target="_blank" rel="noopener noreferrer">${escapeHTML(labels.official)} ↗</a></div><dl><div><dt>${escapeHTML(labels.address)}</dt><dd>${escapeHTML(facts.address)}</dd></div><div><dt>${escapeHTML(labels.hours)}</dt><dd>${escapeHTML(facts.hours[language])}</dd></div><div><dt>${escapeHTML(labels.access)}</dt><dd>${escapeHTML(facts.access[language])}</dd></div><div><dt>${escapeHTML(labels.stay)}</dt><dd>${escapeHTML(facts.stay[language])}</dd></div></dl><a class="place-map-link" href="${escapeHTML(mapSearch(facts.mapQuery))}" target="_blank" rel="noopener noreferrer">${escapeHTML(labels.maps)} ↗</a><div class="nearby-map-links"><a href="${escapeHTML(mapSearch(`cafes near ${facts.mapQuery}`))}" target="_blank" rel="noopener noreferrer">${escapeHTML(labels.cafes)} ↗</a><a href="${escapeHTML(mapSearch(`train stations near ${facts.mapQuery}`))}" target="_blank" rel="noopener noreferrer">${escapeHTML(labels.stations)} ↗</a><a href="${escapeHTML(mapSearch(`parks near ${facts.mapQuery}`))}" target="_blank" rel="noopener noreferrer">${escapeHTML(labels.parks)} ↗</a><a href="${escapeHTML(mapSearch(`sightseeing near ${facts.mapQuery}`))}" target="_blank" rel="noopener noreferrer">${escapeHTML(labels.sights)} ↗</a></div><p class="live-map-note">${escapeHTML(labels.live)}</p></section></section>`;
  $('[data-add-city]', $('#cityPanel')).addEventListener('click', () => addCity(city.id));
  $$('[data-save-place]', $('#cityPanel')).forEach(button => button.addEventListener('click', () => toggleSavedPlace(button.dataset.savePlace)));
  renderCityPicker();
}
function selectCity(id) { selectedCityId = id; renderMap(); }
function toggleSavedPlace(id) { savedPlaces = savedPlaces.includes(id) ? savedPlaces.filter(item => item !== id) : [...savedPlaces, id]; write(KEYS.places, savedPlaces); renderMap(); renderPlanner(); }

function renderGuide() {
  const topic = guideCopy.guide.topics.find(item => item.id === selectedGuideTopic) || guideCopy.guide.topics[0];
  $('#guideContent').innerHTML = `<div class="guide-detail"><span class="eyebrow light-eyebrow">${escapeHTML(guideCopy.guide.overline)} · 0${guideCopy.guide.topics.indexOf(topic) + 1}</span><h3>${escapeHTML(topic.name)}</h3><p>${escapeHTML(topic.summary)}</p><ul>${topic.points.map(point => `<li>${escapeHTML(point)}</li>`).join('')}</ul><a href="${escapeHTML(topic.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(topic.source)} ↗</a></div>`;
  $('#guideContent').querySelector('.guide-detail').setAttribute('aria-label', topic.name);
  $('#guideTopics').innerHTML = guideCopy.guide.topics.map((item, index) => `<button type="button" class="guide-topic ${item.id === topic.id ? 'active' : ''}" data-guide-topic="${item.id}" aria-pressed="${item.id === topic.id}"><span>0${index + 1}</span><strong>${escapeHTML(item.name)}</strong><span aria-hidden="true">↗</span></button>`).join('');
}

function renderTimeline() {
  $('#timeline').innerHTML = copy.eras.map((era, index) => `<button class="era-button ${index === selectedEra ? 'active' : ''}" type="button" aria-pressed="${index === selectedEra}" data-era="${index}"><span class="era-date">${escapeHTML(era.date)}</span><span class="era-name">${escapeHTML(era.name)}</span><span class="era-jp" lang="ja">${escapeHTML(era.jp)}</span></button>`).join('');
  $$('.era-button').forEach(button => button.addEventListener('click', () => { selectedEra = Number(button.dataset.era); renderTimeline(); }));
  const era = copy.eras[selectedEra];
  $('#eraDetail').innerHTML = `<span class="era-detail-label">${escapeHTML(t('timeline.detail'))}</span><div class="era-detail-copy"><h3>${escapeHTML(era.title)}</h3><p>${escapeHTML(era.copy)}</p></div><span class="era-index">0${selectedEra + 1}</span>`;
}

function renderVoices(animate = false) {
  const data = extraCopy.voices;
  const people = data.people;
  if (!people.some(person => person.id === selectedVoice)) selectedVoice = people[0].id;
  const person = people.find(item => item.id === selectedVoice);
  const image = $('#voiceImage');
  image.src = person.image;
  image.alt = person.alt;
  $('#voiceImageNote').textContent = person.credit;
  $('#voiceIndex').textContent = `${String(people.indexOf(person) + 1).padStart(2, '0')} / ${String(people.length).padStart(2, '0')}`;
  $('#voiceStory').innerHTML = `<span class="eyebrow dark-eyebrow">${escapeHTML(person.years)} · ${escapeHTML(person.role)}</span><h3>${escapeHTML(person.name)} <span lang="ja">${escapeHTML(person.jp)}</span></h3><p class="voice-bio">${escapeHTML(person.bio)}</p><div class="voice-works"><span class="eyebrow dark-eyebrow">${escapeHTML(data.works)}</span><p>${escapeHTML(person.works)}</p></div><a class="voice-source" href="${escapeHTML(person.link)}" target="_blank" rel="noopener noreferrer"><span>${escapeHTML(data.readBio)}</span><span>${escapeHTML(person.source)} ↗</span></a>`;
  const links = guideCopy.voiceLinks[person.id];
  if (links) $('#voiceStory').insertAdjacentHTML('beforeend', `<div class="voice-related"><span class="eyebrow dark-eyebrow">${escapeHTML(guideCopy.nav)}</span><div><button type="button" data-related-city="${links.city}">${escapeHTML(guideCopy.placeLabels.city)} · ${escapeHTML(findCity(links.city).name)} ↗</button>${links.film !== undefined ? `<button type="button" data-related-anime="${links.film}">${escapeHTML(guideCopy.placeLabels.film)} ↗</button>` : ''}${person.id === 'miyazaki' ? `<a href="https://www.ghibli-museum.jp/en/" target="_blank" rel="noopener noreferrer">${escapeHTML(guideCopy.placeLabels.museum)} ↗</a>` : ''}</div></div>`);
  $('#voiceIndexList').innerHTML = people.map((item, index) => `<button class="voice-index-item ${item.id === selectedVoice ? 'active' : ''}" type="button" data-voice="${item.id}" aria-pressed="${item.id === selectedVoice}" aria-label="${escapeHTML(data.select)}: ${escapeHTML(item.name)}"><img src="${escapeHTML(item.image)}" alt="" loading="lazy"><span class="voice-index-copy"><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.role)}</small></span><span class="voice-index-number">0${index + 1}</span></button>`).join('');
  const layout = $('.voice-layout');
  layout.classList.toggle('is-changing', animate);
  if (animate) setTimeout(() => layout.classList.remove('is-changing'), 450);
}

function renderAnime(animate = false) {
  const data = extraCopy.anime;
  const films = data.films;
  selectedAnime = Math.min(Math.max(0, selectedAnime), films.length - 1);
  const film = films[selectedAnime];
  const feature = $('#animeFeature');
  feature.classList.toggle('is-switching', animate);
  feature.innerHTML = `<div class="anime-poster"><img src="${escapeHTML(film.poster)}" alt="${escapeHTML(film.title)} — ${escapeHTML(data.posterAlt)}" loading="lazy"></div><div class="anime-copy"><span class="eyebrow light-eyebrow">${escapeHTML(data.index)} · ${String(selectedAnime + 1).padStart(2, '0')} / ${String(films.length).padStart(2, '0')} · ${escapeHTML(film.year)}</span><p class="anime-creator">${escapeHTML(film.creator)}</p><h3>${escapeHTML(film.title)}</h3><p class="anime-jp" lang="ja">${escapeHTML(film.jp)}</p><p class="anime-mood">${escapeHTML(film.mood)}</p><a class="anime-watch" href="${escapeHTML(film.link)}" target="_blank" rel="noopener noreferrer"><span>${escapeHTML(data.watch)}</span><span aria-hidden="true">↗</span></a></div>`;
  $('#animeIndex').innerHTML = films.map((item, index) => `<button class="anime-index-item ${index === selectedAnime ? 'active' : ''}" type="button" data-anime="${index}" aria-pressed="${index === selectedAnime}"><span class="anime-index-number">0${index + 1}</span><span class="anime-index-title">${escapeHTML(item.title)}</span><span class="anime-index-year">${escapeHTML(item.year)}</span><span class="anime-index-arrow" aria-hidden="true">↗</span></button>`).join('');
  if (animate) setTimeout(() => feature.classList.remove('is-switching'), 420);
}

function renderFood() {
  $('#foodGallery').innerHTML = copy.foods.map((food, index) => `<figure class="food-item" data-food="${index}" tabindex="0" role="button" aria-label="${escapeHTML(food.name)}"><div class="food-image"><img src="${imageUrl(food.img, 760)}" alt="${escapeHTML(food.name)} — ${escapeHTML(food.caption)}" loading="lazy"></div><figcaption class="food-caption"><div class="food-meta"><span>${escapeHTML(food.kind)}</span><span>0${index + 1}</span></div><p class="food-name">${escapeHTML(food.name)} <span class="food-jp" lang="ja">${escapeHTML(food.jp)}</span></p><p class="food-description">${escapeHTML(food.caption)}</p></figcaption></figure>`).join('');
  $$('.food-item').forEach(item => {
    const open = () => openGallery(Number(item.dataset.food));
    item.addEventListener('click', open);
    item.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
  });
}

function renderCityPicker() {
  $('#cityPicker').innerHTML = copy.cities.map(city => `<button class="city-chip ${route.includes(city.id) ? 'in-route' : ''}" type="button" data-city-add="${city.id}" aria-pressed="${route.includes(city.id)}">${escapeHTML(city.name)}</button>`).join('');
  $$('[data-city-add]').forEach(button => button.addEventListener('click', () => route.includes(button.dataset.cityAdd) ? removeCity(button.dataset.cityAdd) : addCity(button.dataset.cityAdd)));
}
function removeCity(id) { route = route.filter(value => value !== id); write(KEYS.route, route); renderPlanner(); renderMap(); }
function moveCity(index, direction) {
  const next = index + direction;
  if (next < 0 || next >= route.length) return;
  const reordered = [...route]; [reordered[index], reordered[next]] = [reordered[next], reordered[index]];
  route = reordered; write(KEYS.route, route); renderPlanner();
}
function renderPlanner() {
  renderCityPicker();
  $('#routeCount').textContent = route.length ? `${route.length} ${t('planner.stops')} · ${Math.max(route.length * 2, 2)} ${t('planner.days')}` : '';
  if (!route.length) {
    $('#routeList').innerHTML = `<li class="route-empty">${escapeHTML(t('planner.empty'))}</li>`;
  } else {
    $('#routeList').innerHTML = route.map((id, index) => {
      const city = findCity(id);
      const upTitle = language === 'ja' ? t('planner.moveUp') : t('planner.moveUp');
      return `<li class="route-stop"><span class="route-stop-num">0${index + 1}</span><span><span class="route-stop-name">${escapeHTML(city.name)}</span><span class="route-stop-region"> · ${escapeHTML(city.region)}</span></span><span class="route-controls"><button type="button" data-move="${index}" data-direction="-1" aria-label="${escapeHTML(upTitle)}" title="${escapeHTML(upTitle)}" ${index === 0 ? 'disabled' : ''}>↑</button><button type="button" data-move="${index}" data-direction="1" aria-label="${escapeHTML(t('planner.moveDown'))}" title="${escapeHTML(t('planner.moveDown'))}" ${index === route.length - 1 ? 'disabled' : ''}>↓</button><button type="button" data-remove="${id}" aria-label="${escapeHTML(t('planner.remove'))}: ${escapeHTML(city.name)}" title="${escapeHTML(t('planner.remove'))}">×</button></span></li>`;
    }).join('');
    $$('[data-move]').forEach(button => button.addEventListener('click', () => moveCity(Number(button.dataset.move), Number(button.dataset.direction))));
    $$('[data-remove]').forEach(button => button.addEventListener('click', () => removeCity(button.dataset.remove)));
  }
  $('#routeSaved').textContent = route.length ? t('planner.save') : '';
  const placeRows = savedPlaces.map(key => {
    const [cityId, stopIndex] = key.split('-');
    const detail = guideCopy.cityDetails[cityId];
    return detail?.day[Number(stopIndex)] ? `<li><span><strong>${escapeHTML(findCity(cityId).name)}</strong> · ${escapeHTML(detail.day[Number(stopIndex)])}</span><button type="button" data-unsave-place="${escapeHTML(key)}" aria-label="${escapeHTML(guideCopy.savedPlace)}">×</button></li>` : '';
  }).join('');
  $('#savedPlaces').innerHTML = placeRows || `<li class="saved-empty">${escapeHTML(guideCopy.share === 'Copy trip link' ? 'Save stops from a city guide to see them here.' : guideCopy.share === '旅のリンクをコピー' ? '街のガイドから場所を保存すると、ここに表示されます。' : 'Сохраняйте остановки из городских маршрутов — они появятся здесь.')}</li>`;
  $$('[data-unsave-place]').forEach(button => button.addEventListener('click', () => toggleSavedPlace(button.dataset.unsavePlace)));
  renderBudget();
}

function planPayload() { return { version:1, route, places:savedPlaces, checks:completed, currency:budgetCurrency, rate:exchangeRate, days:tripDays }; }
function setSyncMessage(message, active = false) {
  const node = $('#syncState');
  if (!node) return;
  node.textContent = message;
  node.classList.toggle('is-active', active);
}
async function tripRequest(action, id, payload) {
  const response = await fetch(`${SUPABASE_URL}/functions/v1/trip-share`, {
    method:'POST', headers:{ 'Content-Type':'application/json', apikey:SUPABASE_PUBLISHABLE_KEY },
    body:JSON.stringify({ action, ...(id ? { id } : {}), ...(payload ? { payload } : {}) })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || `HTTP ${response.status}`);
  return result;
}
function queueSharedSync() {
  if (!sharedTripId || applyingCloud || !$('#syncState')) return;
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(() => { cloudSyncTimer = null; syncSharedTrip(); }, 650);
}
async function syncSharedTrip() {
  if (!sharedTripId || cloudBusy) return;
  cloudBusy = true;
  try {
    const result = await tripRequest('update', sharedTripId, planPayload());
    sharedUpdatedAt = result.updated_at;
    setSyncMessage(`${destinationData.labels[language].sync} · ${localizedDate(sharedUpdatedAt)}`, true);
  } catch { setSyncMessage(destinationData.labels[language].syncOffline); }
  finally { cloudBusy = false; }
}
function applySharedPayload(payload) {
  const validIds = new Set(locales.en.cities.map(city => city.id));
  route = Array.isArray(payload.route) ? [...new Set(payload.route.filter(id => validIds.has(id)))].slice(0,9) : [];
  savedPlaces = Array.isArray(payload.places) ? [...new Set(payload.places.filter(key => { const [id,index] = String(key).split('-'); return validIds.has(id) && Number(index) >= 0 && Number(index) < 3; }))].slice(0,27) : [];
  completed = Array.isArray(payload.checks) ? [...new Set(payload.checks.filter(value => Number.isInteger(value) && value >= 0 && value < copy.checklist.length))] : [];
  budgetCurrency = ['JPY','USD','EUR','RUB'].includes(payload.currency) ? payload.currency : 'JPY';
  exchangeRate = Number(payload.rate) > 0 ? Number(payload.rate) : 1;
  tripDays = Math.min(60, Math.max(1, Number(payload.days) || 7));
  applyingCloud = true;
  write(KEYS.route,route); write(KEYS.places,savedPlaces); write(KEYS.checks,completed); write(KEYS.currency,budgetCurrency); write(KEYS.rate,exchangeRate); write(KEYS.days,tripDays);
  applyingCloud = false;
}
async function pullSharedTrip(silent = false) {
  if (!sharedTripId || cloudBusy || cloudSyncTimer) return;
  cloudBusy = true;
  if (!silent) setSyncMessage(destinationData.labels[language].syncLoading);
  try {
    const result = await tripRequest('read', sharedTripId);
    if (!sharedUpdatedAt || result.updated_at !== sharedUpdatedAt) {
      applySharedPayload(result.payload);
      sharedUpdatedAt = result.updated_at;
      renderApp();
    }
    setSyncMessage(`${destinationData.labels[language].sync} · ${localizedDate(sharedUpdatedAt)}`, true);
  } catch (error) {
    setSyncMessage(error.message.includes('expired') || error.message.includes('not found') ? destinationData.labels[language].syncExpired : destinationData.labels[language].syncOffline);
  } finally { cloudBusy = false; }
}
function startSharedPolling() {
  clearInterval(cloudPollTimer);
  if (!sharedTripId) return;
  cloudPollTimer = setInterval(() => { if (!document.hidden) pullSharedTrip(true); }, 15000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) pullSharedTrip(true); });
}
async function copySharedLink() {
  const url = new URL(location.href);
  url.searchParams.delete('plan');
  if (sharedTripId) url.searchParams.set('trip', sharedTripId);
  try { await navigator.clipboard.writeText(url.toString()); showToast(destinationData.labels[language].syncCopied); }
  catch {
    const input = document.createElement('textarea'); input.value = url.toString(); input.style.position = 'fixed'; input.style.opacity = '0'; document.body.append(input); input.select();
    const ok = document.execCommand('copy'); input.remove(); showToast(ok ? destinationData.labels[language].syncCopied : destinationData.labels[language].syncError);
  }
}
async function sharePlan() {
  const labels = destinationData.labels[language];
  try {
    if (!sharedTripId) {
      const created = await tripRequest('create', null, planPayload());
      sharedTripId = created.id; sharedUpdatedAt = created.updated_at; write(KEYS.trip, sharedTripId);
      const url = new URL(location.href); url.searchParams.delete('plan'); url.searchParams.set('trip', sharedTripId); history.replaceState(null, '', url);
      startSharedPolling();
    } else await syncSharedTrip();
    applyStaticTranslations();
    setSyncMessage(`${labels.sync} · ${localizedDate(sharedUpdatedAt || new Date().toISOString())}`, true);
    await copySharedLink();
  } catch { setSyncMessage(labels.syncOffline); showToast(labels.syncError); }
}
async function importSharedPlan() {
  const url = new URL(location.href);
  const fromUrl = url.searchParams.get('trip');
  if (fromUrl && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(fromUrl)) {
    sharedTripId = fromUrl; write(KEYS.trip, sharedTripId); await pullSharedTrip(); startSharedPolling(); return;
  }
  const legacy = url.searchParams.get('plan');
  if (legacy) {
    sharedTripId = null; localStorage.removeItem(KEYS.trip);
    try {
      const raw = decodeURIComponent(escape(atob(legacy.replace(/-/g,'+').replace(/_/g,'/'))));
      const data = JSON.parse(raw);
      if (data.v === 1) applySharedPayload({ route:data.r, places:data.p, checks:completed, currency:data.c, rate:data.x, days:data.d });
    } catch { /* keep the locally saved plan for malformed older links */ }
    url.searchParams.delete('plan'); history.replaceState(null,'',url); renderApp();
  } else if (sharedTripId) {
    url.searchParams.set('trip',sharedTripId); history.replaceState(null,'',url); await pullSharedTrip(); startSharedPolling();
  }
}

function renderBudget() {
  const labels = [t('planner.lodging'), t('planner.food'), t('planner.transport'), t('planner.cultureCost')];
  const amounts = [8500, 4200, 2600, 2000];
  $('#currencySelect').value = budgetCurrency;
  $('#exchangeRate').value = exchangeRate;
  $('#tripDays').value = tripDays;
  $('#rateLabel').textContent = `${t('planner.rate')} ${budgetCurrency}`;
  $('#budgetLines').innerHTML = amounts.map((amount, index) => `<div class="budget-line"><span>${escapeHTML(labels[index])}</span><strong>${money(amount)} / ${escapeHTML(t('planner.perDay'))}</strong></div>`).join('');
  $('#budgetTotal').textContent = money(amounts.reduce((sum, amount) => sum + amount, 0) * tripDays);
}
function renderChecklist() {
  $('#checkList').innerHTML = copy.checklist.map((task, index) => `<li><label class="check-row"><input type="checkbox" data-check="${index}" ${completed.includes(index) ? 'checked' : ''}><span>${escapeHTML(task)}</span></label></li>`).join('');
  $$('[data-check]').forEach(input => input.addEventListener('change', () => {
    const index = Number(input.dataset.check);
    completed = input.checked ? [...new Set([...completed, index])] : completed.filter(value => value !== index);
    write(KEYS.checks, completed); updateChecklistProgress();
  }));
  updateChecklistProgress();
}
function updateChecklistProgress() {
  const count = completed.length;
  $('#checkCount').textContent = `${count} / ${copy.checklist.length}`;
  $('#progressFill').style.width = `${(count / copy.checklist.length) * 100}%`;
  $('#checkCount').setAttribute('aria-label', `${count} ${t('planner.completed')}`);
}

function openGallery(index = 0) {
  selectedFood = (index + copy.foods.length) % copy.foods.length;
  updateGallery();
  $('#galleryDialog').showModal();
}
function updateGallery() {
  const food = copy.foods[selectedFood];
  $('#galleryImage').src = imageUrl(food.img, 1700);
  $('#galleryImage').alt = `${food.name} — ${food.caption}`;
  $('#galleryName').textContent = `${food.name} · ${food.jp}`;
  $('#galleryCaption').textContent = food.caption;
  $('#galleryPosition').textContent = `0${selectedFood + 1} / 0${copy.foods.length}`;
}
function moveGallery(direction) { updateGalleryIndex(direction); updateGallery(); }
function updateGalleryIndex(direction) { selectedFood = (selectedFood + direction + copy.foods.length) % copy.foods.length; }
function showToast(message) {
  const toast = $('#toast'); toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 1700);
}

function renderSearch(query = '') {
  const q = query.trim().toLocaleLowerCase(language === 'ja' ? 'ja-JP' : language === 'ru' ? 'ru-RU' : 'en-US');
  const entries = [
    ...copy.cities.map(item => ({ title: item.name, detail: item.region, kind: 'city', id: item.id })),
    ...copy.foods.map((item, id) => ({ title: item.name, detail: item.kind, kind: 'food', id })),
    ...copy.seasonsData.map(item => ({ title: item.place, detail: item.time, kind: 'season', id: item.key })),
    ...copy.eras.map((item, id) => ({ title: item.name, detail: item.date, kind: 'era', id })),
    ...extraCopy.voices.people.map(item => ({ title: item.name, detail: item.role, kind: 'voice', id: item.id })),
    ...extraCopy.anime.films.map((item, id) => ({ title: item.title, detail: `${item.creator} · ${item.year}`, kind: 'anime', id }))
  ];
  const results = entries.filter(item => `${item.title} ${item.detail}`.toLocaleLowerCase(language === 'ja' ? 'ja-JP' : language === 'ru' ? 'ru-RU' : 'en-US').includes(q)).slice(0, 8);
  $('#searchResults').innerHTML = results.length ? results.map(item => `<button type="button" class="search-result" data-kind="${item.kind}" data-id="${item.id}"><span>${escapeHTML(item.title)}</span><span>${escapeHTML(item.detail)} ↗</span></button>`).join('') : `<p class="search-empty">${escapeHTML(t('nav.noResults'))}</p>`;
  $$('.search-result').forEach(button => button.addEventListener('click', () => {
    const { kind, id } = button.dataset;
    $('#searchDialog').close();
    if (kind === 'city') { selectCity(id); $('#discover').scrollIntoView({ behavior: 'smooth' }); }
    if (kind === 'food') { $('#taste').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => openGallery(Number(id)), 450); }
    if (kind === 'season') { selectedSeason = id; renderSeasons(); $('#seasons').scrollIntoView({ behavior: 'smooth' }); }
    if (kind === 'era') { selectedEra = Number(id); renderTimeline(); $('#culture').scrollIntoView({ behavior: 'smooth' }); }
    if (kind === 'voice') { selectedVoice = id; renderVoices(); $('#voices').scrollIntoView({ behavior: 'smooth' }); }
    if (kind === 'anime') { selectedAnime = Number(id); renderAnime(); $('#anime').scrollIntoView({ behavior: 'smooth' }); }
  }));
}

function renderApp() {
  copy = locales[language] || locales.en;
  extraCopy = voicesAnime[language] || voicesAnime.en;
  guideCopy = travelContent[language] || travelContent.en;
  applyStaticTranslations();
  renderSeasons();
  renderMap();
  renderTimeline();
  renderVoices();
  renderFood();
  renderAnime();
  renderGuide();
  renderPlanner();
  renderChecklist();
  renderSearch($('#siteSearch').value);
}

function initEvents() {
  const updateHeader = () => $('.site-header').classList.toggle('scrolled', window.scrollY > 50);
  addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
  $('#languageSelect').addEventListener('change', event => { language = event.target.value; write(KEYS.lang, language); renderApp(); });
  $('#menuToggle').addEventListener('click', event => {
    const open = event.currentTarget.getAttribute('aria-expanded') !== 'true';
    event.currentTarget.setAttribute('aria-expanded', String(open)); $('#mobileNav').classList.toggle('open', open);
  });
  $$('.mobile-nav a').forEach(link => link.addEventListener('click', () => { $('#mobileNav').classList.remove('open'); $('#menuToggle').setAttribute('aria-expanded', 'false'); }));
  $('#searchOpen').addEventListener('click', () => { $('#searchDialog').showModal(); $('#siteSearch').focus(); renderSearch(''); });
  $('#siteSearch').addEventListener('input', event => renderSearch(event.target.value));
  $('#searchDialog').addEventListener('click', event => { if (event.target === $('#searchDialog')) $('#searchDialog').close(); });
  $('#seasonTabs').addEventListener('click', event => { const button = event.target.closest('[data-season]'); if (!button) return; selectedSeason = button.dataset.season; renderSeasons(); });
  $('#voiceIndexList').addEventListener('click', event => { const button = event.target.closest('[data-voice]'); if (!button || button.dataset.voice === selectedVoice) return; selectedVoice = button.dataset.voice; renderVoices(true); });
  $('#animeIndex').addEventListener('click', event => { const button = event.target.closest('[data-anime]'); if (!button || Number(button.dataset.anime) === selectedAnime) return; selectedAnime = Number(button.dataset.anime); renderAnime(true); });
  $('#guideTopics').addEventListener('click', event => { const button = event.target.closest('[data-guide-topic]'); if (!button) return; selectedGuideTopic = button.dataset.guideTopic; renderGuide(); });
  $('#cityPanel').addEventListener('click', event => {
    const cityButton = event.target.closest('[data-related-city]');
    const animeButton = event.target.closest('[data-related-anime]');
    if (cityButton) { selectCity(cityButton.dataset.relatedCity); $('#discover').scrollIntoView({ behavior: 'smooth' }); }
    if (animeButton) { selectedAnime = Number(animeButton.dataset.relatedAnime); renderAnime(); $('#anime').scrollIntoView({ behavior: 'smooth' }); }
  });
  $('#voiceStory').addEventListener('click', event => {
    const cityButton = event.target.closest('[data-related-city]');
    const animeButton = event.target.closest('[data-related-anime]');
    if (cityButton) { selectCity(cityButton.dataset.relatedCity); $('#discover').scrollIntoView({ behavior: 'smooth' }); }
    if (animeButton) { selectedAnime = Number(animeButton.dataset.relatedAnime); renderAnime(); $('#anime').scrollIntoView({ behavior: 'smooth' }); }
  });
  $('#regionFilter').addEventListener('change', event => {
    selectedRegion = event.target.value;
    if (selectedRegion !== 'all' && findCity(selectedCityId).region !== selectedRegion) selectedCityId = copy.cities.find(city => city.region === selectedRegion)?.id || selectedCityId;
    renderMap();
  });
  $('#currencySelect').addEventListener('change', event => {
    budgetCurrency = event.target.value;
    const rates = { JPY: 1, USD: 150, EUR: 163, RUB: 1.6 };
    exchangeRate = rates[budgetCurrency]; write(KEYS.currency, budgetCurrency); write(KEYS.rate, exchangeRate); renderBudget();
  });
  $('#exchangeRate').addEventListener('input', event => { const value = Number(event.target.value); if (value > 0) { exchangeRate = value; write(KEYS.rate, exchangeRate); renderBudget(); } });
  $('#tripDays').addEventListener('input', event => { tripDays = Math.min(60, Math.max(1, Number(event.target.value) || 1)); write(KEYS.days, tripDays); renderBudget(); });
  $('#clearRoute').addEventListener('click', () => { if (!route.length) return; route = []; write(KEYS.route, route); renderPlanner(); renderMap(); });
  $('#shareRoute').addEventListener('click', sharePlan);
  $('#resetChecklist').addEventListener('click', () => { completed = []; write(KEYS.checks, completed); renderChecklist(); });
  $('#openGallery').addEventListener('click', () => openGallery(0));
  $('#galleryClose').addEventListener('click', () => $('#galleryDialog').close());
  $('#galleryPrev').addEventListener('click', () => moveGallery(-1));
  $('#galleryNext').addEventListener('click', () => moveGallery(1));
  $('#galleryDialog').addEventListener('click', event => { if (event.target === $('#galleryDialog')) $('#galleryDialog').close(); });
  document.addEventListener('keydown', event => {
    if (!$('#galleryDialog').open) return;
    if (event.key === 'ArrowRight') moveGallery(1);
    if (event.key === 'ArrowLeft') moveGallery(-1);
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
    $$('.reveal').forEach(element => observer.observe(element));
  } else $$('.reveal').forEach(element => element.classList.add('is-visible'));
  const parallaxTarget = $('[data-parallax]');
  if (parallaxTarget && !matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(min-width: 701px)').matches) {
    let ticking = false;
    addEventListener('scroll', () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => { const rect = parallaxTarget.getBoundingClientRect(); parallaxTarget.style.translate = `0 ${Math.max(-24, Math.min(24, (innerHeight / 2 - rect.top) * .05))}px`; ticking = false; });
    }, { passive: true });
  }
}

function initThreeScene() {
  const host = $('#heroScene');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!host || reduced) return;
  const mobile = matchMedia('(max-width: 700px)').matches;
  if ('IntersectionObserver' in window) {
    const loader = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { loader.disconnect(); loadThreeScene(host, mobile); }
    }, { rootMargin: '120px' });
    loader.observe(host);
  } else loadThreeScene(host, mobile);
}

async function loadThreeScene(host, mobile) {
  let THREE;
  try { THREE = await import('https://cdn.jsdelivr.net/npm/three@0.171.0/build/three.module.js'); }
  catch { return; }
  if (!THREE.WebGLRenderer || !window.WebGLRenderingContext) return;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !mobile, powerPreference: 'low-power' }); }
  catch { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.5));
  renderer.setSize(host.clientWidth, host.clientHeight, false);
  renderer.shadowMap.enabled = !mobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  $('#heroScene').parentElement.classList.add('scene-ready');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(33, host.clientWidth / host.clientHeight, .1, 100);
  camera.position.set(0, 3.1, 11.4); camera.lookAt(0, 1.75, -.9);
  scene.add(new THREE.HemisphereLight(0xd3d9d4, 0x18202b, 2.05));
  const keyLight = new THREE.DirectionalLight(0xffe6bf, 3.3); keyLight.position.set(-4, 8, 4); keyLight.castShadow = !mobile; scene.add(keyLight);
  const warmLight = new THREE.PointLight(0xc74634, 3.2, 16); warmLight.position.set(3.2, 3.3, .7); scene.add(warmLight);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(7.5, 64), new THREE.MeshStandardMaterial({ color: 0x1d3438, roughness: .82, metalness: .12 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -.1; ground.receiveShadow = !mobile; scene.add(ground);
  const fuji = new THREE.Group(); fuji.position.set(-.35, 0, -4.1); fuji.rotation.y = .3;
  const mountain = new THREE.Mesh(new THREE.ConeGeometry(3.15, 4.6, 56, 1), new THREE.MeshStandardMaterial({ color: 0x697b7d, roughness: .91, flatShading: true })); mountain.position.y = 2.15; mountain.castShadow = !mobile; fuji.add(mountain);
  const snow = new THREE.Mesh(new THREE.ConeGeometry(1.46, 1.8, 56, 1), new THREE.MeshStandardMaterial({ color: 0xd8d7ce, roughness: .8, flatShading: true })); snow.position.y = 3.52; snow.scale.set(1, 1, 1.03); fuji.add(snow); scene.add(fuji);
  const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xc74634, side: THREE.DoubleSide });
  const sun = new THREE.Mesh(new THREE.CircleGeometry(1.05, 48), sunMaterial); sun.position.set(1.4, 3.7, -5.15); scene.add(sun);
  const torii = new THREE.Group(); torii.position.set(.56, .04, .2); torii.rotation.y = -.14;
  const vermilion = new THREE.MeshStandardMaterial({ color: 0xb74435, roughness: .56, metalness: .04 });
  const darkRed = new THREE.MeshStandardMaterial({ color: 0x7d2c28, roughness: .72 });
  const postGeo = new THREE.CylinderGeometry(.13, .2, 3.12, 10);
  for (const x of [-1.17, 1.17]) { const post = new THREE.Mesh(postGeo, vermilion); post.position.set(x, 1.52, 0); post.castShadow = !mobile; post.receiveShadow = !mobile; torii.add(post); }
  const kasagi = new THREE.Mesh(new THREE.BoxGeometry(3.28, .23, .42), vermilion); kasagi.position.set(0, 3.08, 0); kasagi.rotation.z = -.025; kasagi.castShadow = !mobile; torii.add(kasagi);
  const shimagi = new THREE.Mesh(new THREE.BoxGeometry(2.4, .18, .3), darkRed); shimagi.position.set(0, 2.73, .015); torii.add(shimagi);
  const nuki = new THREE.Mesh(new THREE.BoxGeometry(2.05, .16, .3), vermilion); nuki.position.set(0, 2.32, .03); torii.add(nuki);
  const centerPost = new THREE.Mesh(new THREE.BoxGeometry(.2, .5, .2), darkRed); centerPost.position.set(0, 2.52, 0); torii.add(centerPost);
  const stone = new THREE.Mesh(new THREE.SphereGeometry(.47, 14, 10), new THREE.MeshStandardMaterial({ color: 0x687571, roughness: 1 })); stone.position.set(-2.6, .24, .1); stone.scale.set(1.35, .58, .72); stone.castShadow = !mobile; torii.add(stone);
  scene.add(torii);
  const rings = new THREE.Group();
  for (let i = 0; i < 3; i++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(2.55 + i * .12, .012, 4, 96), new THREE.MeshBasicMaterial({ color: 0xb89b62, transparent: true, opacity: .3 - i * .07 })); ring.rotation.x = Math.PI / 2; ring.position.y = -.045 + i * .006; rings.add(ring); }
  scene.add(rings);
  const group = new THREE.Group(); group.add(torii, fuji, sun, rings); scene.add(group);
  let pointerX = 0, pointerY = 0, scrollY = 0, visible = false, frame;
  const target = { x: 0, y: 0 };
  host.addEventListener('pointermove', event => { const rect = host.getBoundingClientRect(); pointerX = ((event.clientX - rect.left) / rect.width - .5) * 2; pointerY = ((event.clientY - rect.top) / rect.height - .5) * 2; });
  host.addEventListener('pointerleave', () => { pointerX = 0; pointerY = 0; });
  const visibility = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible && !frame) animate();
    if (!visible && frame) { cancelAnimationFrame(frame); frame = 0; }
  }, { threshold: .05 }); visibility.observe(host);
  const resize = new ResizeObserver(() => { const width = host.clientWidth, height = host.clientHeight; if (width && height) { camera.aspect = width / height; camera.updateProjectionMatrix(); renderer.setSize(width, height, false); } }); resize.observe(host);
  const onScroll = () => { const rect = host.getBoundingClientRect(); scrollY = Math.max(-1, Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height))); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function animate() {
    if (!visible) { frame = 0; return; }
    frame = requestAnimationFrame(animate);
    target.y += (pointerX * .16 - target.y) * .045;
    target.x += (-pointerY * .07 - target.x) * .045;
    group.rotation.y = target.y + (scrollY - .5) * .08;
    group.rotation.x = target.x + Math.sin(scrollY * Math.PI) * .025;
    rings.rotation.z += .00065;
    renderer.render(scene, camera);
  }
}

renderApp();
initEvents();
initThreeScene();
importSharedPlan();

