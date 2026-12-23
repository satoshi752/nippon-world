import { destinationData } from './destination-data.js?v=20261223-3';

const checkedAt = '2026-12-23';
const tr = (ru,en,ja) => ({ru,en,ja});
const parkHours = tr('Открытая общественная территория; часы отдельных объектов и мероприятий могут отличаться.','Public outdoor space; individual facilities and events may keep separate hours.','屋外の公共空間です。施設やイベントごとに営業時間が異なります。');
const stationHours = tr('Часы работы станции и первые/последние поезда зависят от линии и оператора. Проверьте расписание на дату поездки.','Station access and first/last trains vary by line and operator. Check the timetable for your travel date.','駅の利用時間と始発・終電は路線・事業者によって異なります。利用日の時刻表をご確認ください。');
const cafeChanging = tr('Расписание может меняться в праздники и без предварительного уведомления; проверьте актуальную страницу заведения перед визитом.','Hours can change on holidays or without notice; check the venue’s current page before visiting.','祝日や臨時休業で営業時間が変わる場合があります。訪問前に店舗の最新情報をご確認ください。');
const asTranslation = value => Array.isArray(value) ? tr(...value) : value;
const p = (id,type,lat,lng,names,address,hours,source,sourceName,stay=45) => ({id,type,lat,lng,name:tr(...names),address:tr(...address),hours:asTranslation(hours),source,sourceName:asTranslation(sourceName),checkedAt,stay,geoSource:'OpenStreetMap'});
const landmark = (city,id,lat,lng) => {
  const place = destinationData.cities[city];
  return {id,type:'attraction',lat,lng,name:place.place,address:tr(place.address,place.address,place.address),hours:place.hours,source:place.source,sourceName:tr(place.sourceName,place.sourceName,place.sourceName),checkedAt,stay:60,geoSource:'OpenStreetMap'};
};

export const cityPlaces = {
  tokyo: [
    landmark('tokyo','sensoji',35.7134032,139.7955265),
    p('ueno-park','park',35.7146,139.7739,['Парк Уэно','Ueno Park','上野恩賜公園'],['5-20 Ueno-koen, Taito City, Tokyo 110-0007','5-20 Ueno-koen, Taito City, Tokyo 110-0007','東京都台東区上野公園5-20'],parkHours,'https://www.kensetsu.metro.tokyo.lg.jp/jimusho/toubuk/ueno/kouenannai',tr('Токийское столичное правительство · парк Уэно','Tokyo Metropolitan Government · Ueno Park','東京都建設局 · 上野恩賜公園'),60),
    p('blue-bottle-kiyosumi','cafe',35.6810,139.8002,['Blue Bottle Coffee · Киёмису','Blue Bottle Coffee · Kiyosumi','ブルーボトルコーヒー 清澄白河フラッグシップカフェ'],['1-4-8 Hirano, Koto City, Tokyo 135-0023','1-4-8 Hirano, Koto City, Tokyo 135-0023','東京都江東区平野1-4-8'],tr('Ежедневно 08:00–19:00; возможны изменения.','Daily 08:00–19:00; changes may apply.','毎日 8:00〜19:00。変更の場合あり。'),'https://store.bluebottlecoffee.jp/pages/kiyosumi',tr('Blue Bottle Coffee · страница кафе','Blue Bottle Coffee · café page','Blue Bottle Coffee · 店舗案内'),45),
    p('tokyo-station','station',35.6831606,139.7669118,['Станция Токио','Tokyo Station','東京駅'],['1 Marunouchi, Chiyoda City, Tokyo 100-0005','1 Marunouchi, Chiyoda City, Tokyo 100-0005','東京都千代田区丸の内1丁目'],stationHours,'https://www.jreast.co.jp/e/stations/e1039.html',tr('JR East · информация о станции','JR East · station information','JR東日本 · 駅情報'),15)
  ],
  kyoto: [
    landmark('kyoto','kiyomizudera',34.9943030,135.7844389),
    p('maruyama-park','park',35.0037618,135.7814763,['Парк Маруяма','Maruyama Park','円山公園'],['473 Maruyamacho, Higashiyama Ward, Kyoto 605-0071','473 Maruyamacho, Higashiyama Ward, Kyoto 605-0071','京都市東山区円山町473'],tr('Вход свободный; открытая территория без общего расписания.','Free public outdoor park; no general gate schedule.','入園自由。公園全体の入場時間はありません。'),'https://kyoto.travel/en/destinations/maruyama-park/',tr('Kyoto Travel · парк Маруяма','Kyoto Travel · Maruyama Park','京都観光Navi · 円山公園'),60),
    p('starbucks-ninenzaka','cafe',34.9975,135.7808,['Starbucks · Нинэнзака Ясака Тяя','Starbucks · Ninenzaka Yasaka Chaya','スターバックス コーヒー 京都二寧坂ヤサカ茶屋店'],['349 Masuyacho, Higashiyama Ward, Kyoto 605-0826','349 Masuyacho, Higashiyama Ward, Kyoto 605-0826','京都市東山区高台寺南門通下河原東入桝屋町349'],tr('Ежедневно 08:00–20:00; проверьте праздничные изменения.','Daily 08:00–20:00; check for holiday changes.','毎日 8:00〜20:00。祝日の変更をご確認ください。'),'https://store.starbucks.co.jp/detail-1476/?mode=concept',tr('Starbucks Japan · страница кафе','Starbucks Japan · store page','スターバックス コーヒー ジャパン · 店舗情報'),45),
    p('kyoto-station','station',34.9867548,135.7591544,['Станция Киото','Kyoto Station','京都駅'],['Higashishiokoji Kamadonocho, Shimogyo Ward, Kyoto 600-8215','Higashishiokoji Kamadonocho, Shimogyo Ward, Kyoto 600-8215','京都市下京区東塩小路釜殿町'],stationHours,'https://www.westjr.co.jp/global/en/timetable/',tr('JR West · информация и расписания','JR West · station and timetable information','JR西日本 · 駅・時刻表'),15)
  ],
  osaka: [
    landmark('osaka','osaka-castle',34.6874875,135.5258873),
    p('osaka-castle-park','park',34.6865270,135.5272461,['Парк замка Осака','Osaka Castle Park','大阪城公園'],['1-1 Osakajo, Chuo Ward, Osaka 540-0002','1-1 Osakajo, Chuo Ward, Osaka 540-0002','大阪市中央区大阪城1-1'],parkHours,'https://osakacastlepark.jp/',tr('Официальный сайт парка замка Осака','Osaka Castle Park · official site','大阪城公園 · 公式サイト'),90),
    p('lilo-coffee','cafe',34.6740631,135.4982234,['LiLo Coffee Roasters','LiLo Coffee Roasters','LiLo Coffee Roasters'],['1-10-28 Nishishinsaibashi, Chuo Ward, Osaka 542-0086','1-10-28 Nishishinsaibashi, Chuo Ward, Osaka 542-0086','大阪市中央区西心斎橋1-10-28'],tr('Ежедневно 11:00–23:00; проверьте объявления о временных изменениях.','Every day 11:00–23:00; check current notices for temporary changes.','毎日 11:00〜23:00。臨時変更のお知らせをご確認ください。'),'https://coffee.liloinveve.com/pages/lilo-coffee-roasters-1',tr('LiLo Coffee Roasters · страница заведения','LiLo Coffee Roasters · store page','LiLo Coffee Roasters · 店舗案内'),45),
    p('osaka-station','station',34.7024108,135.4976184,['Станция Осака','Osaka Station','大阪駅'],['3-1-1 Umeda, Kita Ward, Osaka 530-0001','3-1-1 Umeda, Kita Ward, Osaka 530-0001','大阪市北区梅田3-1-1'],stationHours,'https://www.westjr.co.jp/global/en/timetable/',tr('JR West · информация и расписания','JR West · station and timetable information','JR西日本 · 駅・時刻表'),15)
  ],
  sapporo: [
    landmark('sapporo','clock-tower',43.0625537,141.3536448),
    p('odori-park','park',43.0599018,141.3475101,['Парк Одори','Odori Park','大通公園'],['Odori Nishi 1–12, Chuo Ward, Sapporo 060-0042','Odori Nishi 1–12, Chuo Ward, Sapporo 060-0042','札幌市中央区大通西1〜12丁目'],parkHours,'https://odori-park.jp/',tr('Odori Park · официальный сайт','Odori Park · official site','大通公園 · 公式サイト'),60),
    p('morihico','cafe',43.0533116,141.3186356,['MORIHICO. · Roasting & Coffee','MORIHICO. · Roasting & Coffee','MORIHICO. ROASTING & COFFEE'],['1-32 Kikusui 8-jo 2-chome, Shiroishi Ward, Sapporo 003-0808','1-32 Kikusui 8-jo 2-chome, Shiroishi Ward, Sapporo 003-0808','札幌市白石区菊水8条2丁目1-32'],tr('10:00–18:00; закрыто по вторникам. Праздничные изменения возможны.','10:00–18:00; closed Tuesdays. Holiday changes may apply.','10:00〜18:00、火曜定休。祝日等に変更の場合あり。'),'https://www.morihico.com/shop/morihico-roasting-and-coffee/',tr('MORIHICO. · страница заведения','MORIHICO. · store page','MORIHICO. · 店舗案内'),60),
    p('sapporo-station','station',43.0686555,141.3507870,['Станция Саппоро','Sapporo Station','札幌駅'],['Kita 6 Nishi 4, Kita Ward, Sapporo 060-0806','Kita 6 Nishi 4, Kita Ward, Sapporo 060-0806','札幌市北区北6条西4丁目'],stationHours,'https://www.jrhokkaido.co.jp/global/english/',tr('JR Hokkaido · маршруты и расписания','JR Hokkaido · routes and timetables','JR北海道 · 路線・時刻表'),15)
  ],
  kamakura: [
    landmark('kamakura','kotokuin',35.3167,139.5357),
    p('yuihama-park','park',35.3035,139.5482,['Прибрежный парк Камакуры · Юигахама','Kamakura Seaside Park · Yuigahama','鎌倉海浜公園 由比ガ浜地区'],['Yuigahama 4-chome, Kamakura, Kanagawa 248-0014','Yuigahama 4-chome, Kamakura, Kanagawa 248-0014','神奈川県鎌倉市由比ガ浜4丁目'],parkHours,'https://www.city.kamakura.kanagawa.jp/koen/p_kaihin.html',tr('Город Камакура · прибрежный парк','Kamakura City · seaside park','鎌倉市 · 鎌倉海浜公園'),60),
    p('starbucks-kamakura','cafe',35.3197,139.5516,['Starbucks · Камакура','Starbucks · Kamakura','スターバックス コーヒー 鎌倉店'],['1-2-7 Komachi, Kamakura, Kanagawa 248-0006','1-2-7 Komachi, Kamakura, Kanagawa 248-0006','神奈川県鎌倉市小町1-2-7'],tr('Обычно 07:00–22:00; график может меняться, проверьте страницу магазина.','Usually 07:00–22:00; hours can change, check the store page.','通常 7:00〜22:00。変更の場合があるため店舗情報をご確認ください。'),'https://store.starbucks.co.jp/detail-396/',tr('Starbucks Japan · страница кафе','Starbucks Japan · store page','スターバックス コーヒー ジャパン · 店舗情報'),45),
    p('kamakura-station','station',35.3190030,139.5506805,['Станция Камакура','Kamakura Station','鎌倉駅'],['1 Komachi, Kamakura, Kanagawa 248-0006','1 Komachi, Kamakura, Kanagawa 248-0006','神奈川県鎌倉市小町1丁目'],stationHours,'https://www.jreast.co.jp/e/stations/e470.html',tr('JR East · информация о станции','JR East · station information','JR東日本 · 駅情報'),15)
  ],
  kobe: [
    landmark('kobe','nunobiki',34.7150568,135.1923434),
    p('meriken-park','park',34.6833086,135.1893213,['Парк Мерикэн','Meriken Park','メリケンパーク'],['2 Hatobacho, Chuo Ward, Kobe 650-0042','2 Hatobacho, Chuo Ward, Kobe 650-0042','神戸市中央区波止場町2'],parkHours,'https://www.feel-kobe.jp/en/attractions/detail_1006.html',tr('VISIT KOBE · парк Мерикэн','VISIT KOBE · Meriken Park','神戸公式観光サイト · メリケンパーク'),60),
    p('nishimura-coffee','cafe',34.6939,135.1914,['Кофейня Нисимура · главная','Nishimura Coffee · Main Branch','にしむら珈琲店 中山手本店'],['1-26-3 Nakayamatedori, Chuo Ward, Kobe 650-0004','1-26-3 Nakayamatedori, Chuo Ward, Kobe 650-0004','神戸市中央区中山手通1-26-3'],cafeChanging,'https://kobe-nishimura.jp/company/',tr('Nishimura Coffee · официальные сведения','Nishimura Coffee · official information','神戸にしむら珈琲店 · 公式情報'),60),
    p('sannomiya-station','station',34.6935678,135.1958689,['Станция Санномия','Sannomiya Station','三宮駅'],['1 Kitanagasadori, Chuo Ward, Kobe 650-0001','1 Kitanagasadori, Chuo Ward, Kobe 650-0001','神戸市中央区北長狭通1丁目'],stationHours,'https://www.jr-odekake.net/en/railroad/kobe/',tr('JR West · доступ и расписания','JR West · access and timetable information','JR西日本 · 駅・時刻表'),15)
  ],
  nara: [
    landmark('nara','todaiji',34.6886,135.8398),
    p('nara-park','park',34.6829008,135.8545975,['Парк Нара','Nara Park','奈良公園'],['Zoshicho, Nara 630-8211','Zoshicho, Nara 630-8211','奈良市雑司町'],parkHours,'https://www.visitnara.jp/destinations/area/nara-park/',tr('Официальный путеводитель Нары · парк','Official Nara Travel Guide · park','奈良県観光公式サイト · 奈良公園'),120),
    p('cafe-etranger','cafe',34.6838,135.8275,['CAFE ETRANGER NARAD','CAFE ETRANGER NARAD','CAFE ETRANGER NARAD'],['23-4 Kamisanjocho, Nara 630-8228','23-4 Kamisanjocho, Nara 630-8228','奈良市上三条町23-4'],tr('Кафе и пицца: 11:00–22:00, последний заказ 21:30; отдельные дни могут отличаться.','Café and pizza: 11:00–22:00, last order 21:30; some days may differ.','カフェ・ピッツァ 11:00〜22:00（L.O.21:30）。曜日等で異なる場合あり。'),'https://cafe-etranger.jp/',tr('CAFE ETRANGER NARAD · официальный сайт','CAFE ETRANGER NARAD · official site','CAFE ETRANGER NARAD · 公式サイト'),60),
    p('kintetsu-nara-station','station',34.6844339,135.8285545,['Станция Кинтэцу-Нара','Kintetsu-Nara Station','近鉄奈良駅'],['28 Higashimuki Nakamachi, Nara 630-8215','28 Higashimuki Nakamachi, Nara 630-8215','奈良市東向中町28'],stationHours,'https://www.kintetsu.co.jp/foreign/english/',tr('Kintetsu Railway · маршруты и расписания','Kintetsu Railway · routes and timetables','近畿日本鉄道 · 路線・時刻表'),15)
  ],
  hiroshima: [
    landmark('hiroshima','peace-museum',34.3931122,132.4534445),
    p('peace-park','park',34.3918,132.4524,['Парк мира в Хиросиме','Hiroshima Peace Memorial Park','広島平和記念公園'],['1 Nakajimacho, Naka Ward, Hiroshima 730-0811','1 Nakajimacho, Naka Ward, Hiroshima 730-0811','広島市中区中島町1'],parkHours,'https://dive-hiroshima.com/en/information/faq-004/',tr('Официальный путеводитель Хиросимы · парк мира','The Official Guide to Hiroshima · Peace Park','ひろしま公式観光サイト · 平和記念公園'),90),
    p('obscura-hondori','cafe',34.3930,132.4595,['OBSCURA Coffee Roasters · Хондори','OBSCURA Coffee Roasters · Hondori','OBSCURA Coffee Roasters 本通'],['3-1 Hondori, Naka Ward, Hiroshima 730-0035','3-1 Hondori, Naka Ward, Hiroshima 730-0035','広島市中区本通3-1'],cafeChanging,'https://obscura-coffee.com/shop/',tr('OBSCURA Coffee Roasters · список кафе','OBSCURA Coffee Roasters · shop list','OBSCURA COFFEE ROASTERS · 店舗一覧'),45),
    p('hiroshima-station','station',34.3978256,132.4755766,['Станция Хиросима','Hiroshima Station','広島駅'],['2-37 Matsubaracho, Minami Ward, Hiroshima 732-0822','2-37 Matsubaracho, Minami Ward, Hiroshima 732-0822','広島市南区松原町2-37'],stationHours,'https://www.westjr.co.jp/global/en/timetable/',tr('JR West · информация и расписания','JR West · station and timetable information','JR西日本 · 駅・時刻表'),15)
  ],
  fukuoka: [
    landmark('fukuoka','fukuoka-tower',33.5932744,130.3514862),
    p('ohori-park','park',33.5861263,130.3763271,['Парк Охори','Ohori Park','大濠公園'],['1-2 Ohorikoen, Chuo Ward, Fukuoka 810-0051','1-2 Ohorikoen, Chuo Ward, Fukuoka 810-0051','福岡市中央区大濠公園1-2'],parkHours,'https://www.ohorikouen.jp/en/',tr('Парк Охори · официальный сайт','Ohori Park · official site','大濠公園 · 公式サイト'),75),
    p('rec-yakuin','cafe',33.5815401,130.4035450,['REC COFFEE · Якуин-экимаэ','REC COFFEE · Yakuin Ekimae','REC COFFEE 薬院駅前店'],['1-1-26 Shirogane, Chuo Ward, Fukuoka 810-0012','1-1-26 Shirogane, Chuo Ward, Fukuoka 810-0012','福岡市中央区白金1-1-26'],tr('Ежедневно 08:00–22:00; праздничный график уточняйте у заведения.','Daily 08:00–22:00; check the store for holiday hours.','毎日 8:00〜22:00。祝日の営業時間は店舗にご確認ください。'),'https://rec-coffee.com/en/pages/coffee-shop',tr('REC COFFEE · список кафе','REC COFFEE · store list','REC COFFEE · 店舗一覧'),45),
    p('hakata-station','station',33.5900413,130.4199026,['Станция Хаката','Hakata Station','博多駅'],['1-1 Hakataekichuogai, Hakata Ward, Fukuoka 812-0012','1-1 Hakataekichuogai, Hakata Ward, Fukuoka 812-0012','福岡市博多区博多駅中央街1-1'],stationHours,'https://www.jrkyushu.co.jp/english/railway/',tr('JR Kyushu · маршруты и расписания','JR Kyushu · routes and timetables','JR九州 · 路線・時刻表'),15)
  ]
};

export const placeTypeLabels = {
  ru:{all:'Все типы',allRegions:'Все регионы',attraction:'Достопримечательность',park:'Парк',cafe:'Кафе',station:'Станция',filter:'Тип места',region:'Регион',city:'Город',mapAlt:'Интерактивная карта мест',open:'Открыть на карте',directions:'Построить маршрут',save:'Добавить в поездку',saved:'Добавлено в поездку',source:'Источник и часы',checked:'Проверено',coordinates:'Координаты',sourceMap:'Картографическая основа · OpenStreetMap',osm:'Карта © OpenStreetMap contributors'},
  en:{all:'All place types',allRegions:'All regions',attraction:'Attraction',park:'Park',cafe:'Café',station:'Station',filter:'Place type',region:'Region',city:'City',mapAlt:'Interactive map of places',open:'Open in maps',directions:'Build route',save:'Add to trip',saved:'Added to trip',source:'Source and hours',checked:'Checked',coordinates:'Coordinates',sourceMap:'Map data · OpenStreetMap',osm:'Map © OpenStreetMap contributors'},
  ja:{all:'すべての種類',allRegions:'すべての地域',attraction:'見どころ',park:'公園',cafe:'カフェ',station:'駅',filter:'場所の種類',region:'地域',city:'都市',mapAlt:'スポットのインタラクティブマップ',open:'地図で開く',directions:'ルートを作成',save:'旅に追加',saved:'旅に追加済み',source:'情報源・営業時間',checked:'確認日',coordinates:'座標',sourceMap:'地図データ · OpenStreetMap',osm:'地図 © OpenStreetMap contributors'}
};

