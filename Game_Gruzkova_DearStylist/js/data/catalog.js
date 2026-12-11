/* Каталог Dear Stylist. Файл создан автоматически из картинок в assets (рамки bbox и контуры clip посчитаны заранее,
   потому что при запуске с диска браузер не даёт читать пиксели картинок). */
window.DS = window.DS || {};
DS.PALETTE = [
  {
    'key': 'red',
    'name': 'Красный',
    'hex': '#D9534F',
    'neutral': false
  },
  {
    'key': 'pink',
    'name': 'Розовый',
    'hex': '#F2A7BE',
    'neutral': false
  },
  {
    'key': 'orange',
    'name': 'Оранжевый',
    'hex': '#F0965A',
    'neutral': false
  },
  {
    'key': 'yellow',
    'name': 'Жёлтый',
    'hex': '#F5D76E',
    'neutral': false
  },
  {
    'key': 'green',
    'name': 'Зелёный',
    'hex': '#6FA86B',
    'neutral': false
  },
  {
    'key': 'lightblue',
    'name': 'Голубой',
    'hex': '#9CCFEA',
    'neutral': false
  },
  {
    'key': 'blue',
    'name': 'Синий',
    'hex': '#3D5A9E',
    'neutral': false
  },
  {
    'key': 'purple',
    'name': 'Фиолетовый',
    'hex': '#9B7BC4',
    'neutral': false
  },
  {
    'key': 'white',
    'name': 'Белый',
    'hex': '#FBF8F2',
    'neutral': true
  },
  {
    'key': 'beige',
    'name': 'Бежевый',
    'hex': '#E4D2B5',
    'neutral': true
  },
  {
    'key': 'gray',
    'name': 'Серый',
    'hex': '#A3A3A8',
    'neutral': true
  },
  {
    'key': 'black',
    'name': 'Чёрный',
    'hex': '#2B2A2E',
    'neutral': true
  }
];
DS.DOLLS = [
  {
    'id': 'doll01',
    'name': 'Эмма',
    'img': 'assets/dolls/doll-01-emma.png',
    'face': [186, 48, 228]
  },
  {
    'id': 'doll02',
    'name': 'Мэй',
    'img': 'assets/dolls/doll-02-mei.png',
    'face': [186, 48, 228]
  },
  {
    'id': 'doll03',
    'name': 'Наоми',
    'img': 'assets/dolls/doll-03-naomi.png',
    'face': [186, 48, 228]
  },
  {
    'id': 'doll04',
    'name': 'Амира',
    'img': 'assets/dolls/doll-04-amira.png',
    'face': [186, 48, 228]
  },
  {
    'id': 'doll05',
    'name': 'Софи',
    'img': 'assets/dolls/doll-05-sophie.png',
    'face': [186, 48, 228]
  }
];
DS.CATALOG = [
  {
    'id': 'T01',
    'cat': 'top',
    'fason': 'Футболка',
    'group': 'tshirt',
    'name': 'Белая базовая футболка',
    'color': 'white',
    'seasons': ['summer', 'winter'],
    'styles': ['casual', 'sport', 'home'],
    'img': 'assets/clothes/top/t01-white-tshirt.png',
    'bbox': [172, 250, 428, 525]
  },
  {
    'id': 'T02',
    'cat': 'top',
    'fason': 'Футболка',
    'group': 'tshirt',
    'name': 'Розовая футболка с сердечками',
    'color': 'pink',
    'seasons': ['summer', 'winter'],
    'styles': ['casual', 'home', 'beach'],
    'img': 'assets/clothes/top/t02-pink-hearts-tshirt.png',
    'bbox': [172, 250, 429, 525]
  },
  {
    'id': 'T03',
    'cat': 'top',
    'fason': 'Топ на бретелях',
    'group': 'top',
    'name': 'Жёлтый топ на бретелях',
    'color': 'yellow',
    'seasons': ['summer'],
    'styles': ['casual', 'beach'],
    'img': 'assets/clothes/top/t03-yellow-cami-top.png',
    'bbox': [212, 250, 389, 523]
  },
  {
    'id': 'T04',
    'cat': 'top',
    'fason': 'Топ на бретелях',
    'group': 'top',
    'name': 'Оранжевый топ с рюшами',
    'color': 'orange',
    'seasons': ['summer'],
    'styles': ['casual', 'beach', 'festive'],
    'img': 'assets/clothes/top/t04-orange-ruffle-top.png',
    'bbox': [161, 243, 441, 531]
  },
  {
    'id': 'T05',
    'cat': 'top',
    'fason': 'Блузка',
    'group': 'blouse',
    'name': 'Белая блузка с кружевным воротничком',
    'color': 'white',
    'seasons': ['summer', 'winter'],
    'styles': ['business', 'festive', 'casual'],
    'img': 'assets/clothes/top/t05-white-lace-blouse.png',
    'bbox': [135, 238, 463, 584]
  },
  {
    'id': 'T06',
    'cat': 'top',
    'fason': 'Блузка',
    'group': 'blouse',
    'name': 'Розовая блузка с бантом',
    'color': 'pink',
    'seasons': ['summer', 'winter'],
    'styles': ['business', 'festive'],
    'img': 'assets/clothes/top/t06-pink-bow-blouse.png',
    'bbox': [151, 226, 447, 541]
  },
  {
    'id': 'T07',
    'cat': 'top',
    'fason': 'Рубашка',
    'group': 'shirt',
    'name': 'Голубая рубашка в полоску',
    'color': 'lightblue',
    'seasons': ['summer', 'winter'],
    'styles': ['business', 'casual'],
    'img': 'assets/clothes/top/t07-lightblue-striped-shirt.png',
    'bbox': [140, 234, 458, 553]
  },
  {
    'id': 'T08',
    'cat': 'top',
    'fason': 'Рубашка',
    'group': 'shirt',
    'name': 'Зелёная рубашка в клетку',
    'color': 'green',
    'seasons': ['summer', 'winter'],
    'styles': ['casual'],
    'img': 'assets/clothes/top/t08-green-plaid-shirt.png',
    'bbox': [143, 236, 457, 559]
  },
  {
    'id': 'T09',
    'cat': 'top',
    'fason': 'Свитер',
    'group': 'sweater',
    'name': 'Бежевый свитер с косами',
    'color': 'beige',
    'seasons': ['winter'],
    'styles': ['casual', 'home'],
    'img': 'assets/clothes/top/t09-beige-cable-sweater.png',
    'bbox': [146, 242, 454, 559]
  },
  {
    'id': 'T10',
    'cat': 'top',
    'fason': 'Свитер',
    'group': 'sweater',
    'name': 'Красный свитер',
    'color': 'red',
    'seasons': ['winter'],
    'styles': ['casual', 'festive'],
    'img': 'assets/clothes/top/t10-red-sweater.png',
    'bbox': [135, 247, 461, 562]
  },
  {
    'id': 'T11',
    'cat': 'top',
    'fason': 'Худи',
    'group': 'hoodie',
    'name': 'Серое худи',
    'color': 'gray',
    'seasons': ['summer', 'winter'],
    'styles': ['sport', 'casual', 'home'],
    'img': 'assets/clothes/top/t11-gray-hoodie.png',
    'bbox': [127, 229, 473, 569]
  },
  {
    'id': 'T12',
    'cat': 'top',
    'fason': 'Водолазка',
    'group': 'sweater',
    'name': 'Чёрная водолазка',
    'color': 'black',
    'seasons': ['winter'],
    'styles': ['business', 'casual', 'festive'],
    'img': 'assets/clothes/top/t12-black-turtleneck.png',
    'bbox': [139, 218, 461, 582]
  },
  {
    'id': 'B01',
    'cat': 'bottom',
    'fason': 'Классические брюки',
    'group': 'trousers',
    'name': 'Чёрные классические брюки',
    'color': 'black',
    'seasons': ['summer', 'winter'],
    'styles': ['business', 'festive'],
    'img': 'assets/clothes/bottom/b01-black-trousers.png',
    'bbox': [176, 440, 422, 1146]
  },
  {
    'id': 'B02',
    'cat': 'bottom',
    'fason': 'Классические брюки',
    'group': 'trousers',
    'name': 'Бежевые широкие брюки',
    'color': 'beige',
    'seasons': ['summer', 'winter'],
    'styles': ['business', 'casual'],
    'img': 'assets/clothes/bottom/b02-beige-wide-trousers.png',
    'bbox': [145, 426, 454, 1067]
  },
  {
    'id': 'B03',
    'cat': 'bottom',
    'fason': 'Джинсы',
    'group': 'jeans',
    'name': 'Синие прямые джинсы',
    'color': 'blue',
    'seasons': ['summer', 'winter'],
    'styles': ['casual'],
    'img': 'assets/clothes/bottom/b03-blue-straight-jeans.png',
    'bbox': [190, 454, 408, 1143]
  },
  {
    'id': 'B04',
    'cat': 'bottom',
    'fason': 'Джинсы',
    'group': 'jeans',
    'name': 'Голубые джинсы клёш',
    'color': 'lightblue',
    'seasons': ['summer', 'winter'],
    'styles': ['casual'],
    'img': 'assets/clothes/bottom/b04-lightblue-flare-jeans.png',
    'bbox': [145, 455, 452, 1128]
  },
  {
    'id': 'B05',
    'cat': 'bottom',
    'fason': 'Шорты',
    'group': 'shorts',
    'name': 'Белые шорты',
    'color': 'white',
    'seasons': ['summer'],
    'styles': ['casual', 'beach', 'sport', 'home'],
    'img': 'assets/clothes/bottom/b05-white-shorts.png',
    'bbox': [181, 462, 419, 613]
  },
  {
    'id': 'B06',
    'cat': 'bottom',
    'fason': 'Шорты',
    'group': 'shorts',
    'name': 'Голубые джинсовые шорты',
    'color': 'lightblue',
    'seasons': ['summer'],
    'styles': ['casual', 'beach'],
    'img': 'assets/clothes/bottom/b06-lightblue-denim-shorts.png',
    'bbox': [186, 458, 411, 598]
  },
  {
    'id': 'B07',
    'cat': 'bottom',
    'fason': 'Спортивные брюки',
    'group': 'sportpants',
    'name': 'Серые спортивные брюки',
    'color': 'gray',
    'seasons': ['summer', 'winter'],
    'styles': ['sport', 'home'],
    'img': 'assets/clothes/bottom/b07-gray-joggers.png',
    'bbox': [166, 465, 439, 1079]
  },
  {
    'id': 'B08',
    'cat': 'bottom',
    'fason': 'Расклешённая юбка',
    'group': 'skirt',
    'name': 'Розовая юбка в горошек',
    'color': 'pink',
    'seasons': ['summer', 'winter'],
    'styles': ['casual', 'festive'],
    'img': 'assets/clothes/bottom/b08-pink-polka-skirt.png',
    'bbox': [152, 442, 445, 639]
  },
  {
    'id': 'B09',
    'cat': 'bottom',
    'fason': 'Прямая юбка',
    'group': 'skirt',
    'name': 'Серая юбка-карандаш',
    'color': 'gray',
    'seasons': ['summer', 'winter'],
    'styles': ['business'],
    'img': 'assets/clothes/bottom/b09-gray-pencil-skirt.png',
    'bbox': [194, 457, 405, 825]
  },
  {
    'id': 'B10',
    'cat': 'bottom',
    'fason': 'Расклешённая юбка',
    'group': 'skirt',
    'name': 'Жёлтая плиссированная юбка',
    'color': 'yellow',
    'seasons': ['summer'],
    'styles': ['casual', 'beach', 'festive'],
    'img': 'assets/clothes/bottom/b10-yellow-pleated-skirt.png',
    'bbox': [164, 440, 436, 625]
  },
  {
    'id': 'D01',
    'cat': 'dress',
    'fason': 'Короткое платье',
    'group': 'dress',
    'name': 'Красное платье в горошек',
    'color': 'red',
    'seasons': ['summer'],
    'styles': ['casual', 'festive'],
    'img': 'assets/clothes/dress/d01-red-polka-dress.png',
    'bbox': [133, 255, 464, 681]
  },
  {
    'id': 'D02',
    'cat': 'dress',
    'fason': 'Длинное платье',
    'group': 'dress',
    'name': 'Фиолетовое вечернее платье',
    'color': 'purple',
    'seasons': ['summer', 'winter'],
    'styles': ['festive'],
    'img': 'assets/clothes/dress/d02-purple-gown.png',
    'bbox': [86, 257, 515, 1032]
  },
  {
    'id': 'D03',
    'cat': 'dress',
    'fason': 'Сарафан',
    'group': 'sundress',
    'name': 'Голубой сарафан в цветочек',
    'color': 'lightblue',
    'seasons': ['summer'],
    'styles': ['casual', 'beach'],
    'img': 'assets/clothes/dress/d03-lightblue-floral-sundress.png',
    'bbox': [113, 259, 486, 790]
  },
  {
    'id': 'D04',
    'cat': 'dress',
    'fason': 'Платье-свитер',
    'group': 'dress',
    'name': 'Зелёное платье-свитер',
    'color': 'green',
    'seasons': ['winter'],
    'styles': ['casual', 'home'],
    'img': 'assets/clothes/dress/d04-green-sweater-dress.png',
    'bbox': [138, 226, 460, 662]
  },
  {
    'id': 'D05',
    'cat': 'dress',
    'fason': 'Длинный комбинезон',
    'group': 'jumpsuit',
    'name': 'Синий комбинезон',
    'color': 'blue',
    'seasons': ['summer', 'winter'],
    'styles': ['casual', 'business'],
    'img': 'assets/clothes/dress/d05-blue-jumpsuit.png',
    'bbox': [134, 236, 465, 1022]
  },
  {
    'id': 'D06',
    'cat': 'dress',
    'fason': 'Короткий комбинезон',
    'group': 'jumpsuit',
    'name': 'Оранжевый комбинезон-шорты',
    'color': 'orange',
    'seasons': ['summer'],
    'styles': ['casual', 'beach'],
    'img': 'assets/clothes/dress/d06-orange-romper.png',
    'bbox': [174, 230, 423, 592]
  },
  {
    'id': 'D07',
    'cat': 'dress',
    'fason': 'Длинное платье',
    'group': 'dress',
    'name': 'Чёрное платье миди',
    'color': 'black',
    'seasons': ['summer', 'winter'],
    'styles': ['festive', 'business'],
    'img': 'assets/clothes/dress/d07-black-midi-dress.png',
    'bbox': [137, 258, 463, 860]
  },
  {
    'id': 'O01',
    'cat': 'outerwear',
    'fason': 'Кардиган',
    'group': 'cardigan',
    'name': 'Розовый кардиган',
    'color': 'pink',
    'seasons': ['summer', 'winter'],
    'styles': ['casual', 'home'],
    'img': 'assets/clothes/outerwear/o01-pink-cardigan.png',
    'bbox': [133, 243, 467, 579],
    'clip':
      'polygon(43.3% 0.0%, 56.7% 0.0%, 56.7% 20.2%, 60.3% 21.2%, 64.5% 22.2%, 66.2% 23.2%, 67.0% 24.2%, 67.3% 25.2%, 67.8% 26.2%, 68.2% 27.3%, 68.7% 28.2%, 68.8% 29.2%, 69.3% 30.2%, 69.7% 31.2%, 70.2% 32.2%, 70.8% 33.2%, 71.5% 34.2%, 72.3% 35.2%, 73.2% 36.2%, 74.2% 37.2%, 75.0% 38.2%, 75.7% 39.2%, 76.3% 40.2%, 77.0% 41.2%, 77.3% 42.2%, 77.3% 43.2%, 77.0% 44.2%, 75.8% 45.2%, 76.0% 46.2%, 76.3% 47.2%, 100.0% 48.2%, 100.0% 100.0%, 0.0% 100.0%, 0.0% 48.2%, 23.2% 47.2%, 23.7% 46.2%, 23.8% 45.2%, 22.8% 44.2%, 22.5% 43.2%, 22.7% 42.2%, 23.0% 41.2%, 23.7% 40.2%, 24.3% 39.2%, 25.0% 38.2%, 25.8% 37.2%, 26.7% 36.2%, 27.5% 35.2%, 28.3% 34.2%, 29.0% 33.2%, 29.7% 32.2%, 30.2% 31.2%, 30.5% 30.2%, 31.0% 29.2%, 31.3% 28.2%, 31.7% 27.3%, 32.0% 26.2%, 32.5% 25.2%, 32.8% 24.2%, 33.7% 23.2%, 35.3% 22.2%, 39.7% 21.2%, 43.3% 20.2%)'
  },
  {
    'id': 'O02',
    'cat': 'outerwear',
    'fason': 'Жакет',
    'group': 'blazer',
    'name': 'Бежевый жакет',
    'color': 'beige',
    'seasons': ['summer', 'winter'],
    'styles': ['business', 'casual', 'festive'],
    'img': 'assets/clothes/outerwear/o02-beige-blazer.png',
    'bbox': [131, 216, 466, 607],
    'clip':
      'polygon(45.5% 0.0%, 53.8% 0.0%, 53.8% 18.0%, 56.2% 19.0%, 57.7% 20.0%, 59.8% 21.0%, 63.8% 22.0%, 65.7% 23.0%, 66.3% 24.0%, 66.8% 25.0%, 67.2% 26.0%, 67.3% 27.0%, 67.7% 28.0%, 67.8% 29.0%, 68.2% 30.0%, 68.3% 31.0%, 68.7% 32.0%, 68.8% 33.0%, 69.2% 34.0%, 69.8% 35.0%, 70.2% 36.0%, 70.7% 37.0%, 71.0% 38.0%, 71.5% 39.0%, 72.0% 40.0%, 72.5% 41.0%, 73.2% 42.0%, 73.7% 43.0%, 74.2% 44.0%, 74.8% 45.0%, 75.3% 46.0%, 75.8% 47.0%, 76.5% 48.0%, 77.0% 49.0%, 75.3% 50.0%, 100.0% 50.5%, 100.0% 100.0%, 0.0% 100.0%, 0.0% 50.5%, 24.0% 50.0%, 22.5% 49.0%, 23.0% 48.0%, 23.5% 47.0%, 24.0% 46.0%, 24.7% 45.0%, 25.2% 44.0%, 25.7% 43.0%, 26.2% 42.0%, 26.8% 41.0%, 27.3% 40.0%, 27.8% 39.0%, 28.3% 38.0%, 28.8% 37.0%, 29.5% 36.0%, 29.7% 35.0%, 30.0% 34.0%, 30.3% 33.0%, 30.7% 32.0%, 30.8% 31.0%, 31.2% 30.0%, 31.5% 29.0%, 31.7% 28.0%, 32.0% 27.0%, 32.2% 26.0%, 32.5% 25.0%, 33.0% 24.0%, 33.7% 23.0%, 35.7% 22.0%, 39.8% 21.0%, 41.8% 20.0%, 43.3% 19.0%, 45.5% 18.0%)'
  },
  {
    'id': 'O03',
    'cat': 'outerwear',
    'fason': 'Джинсовая куртка',
    'group': 'jacket',
    'name': 'Синяя джинсовая куртка',
    'color': 'blue',
    'seasons': ['summer', 'winter'],
    'styles': ['casual'],
    'img': 'assets/clothes/outerwear/o03-blue-denim-jacket.png',
    'bbox': [131, 222, 469, 592],
    'clip':
      'polygon(44.8% 0.0%, 55.0% 0.0%, 55.0% 18.5%, 57.7% 19.5%, 59.2% 20.5%, 61.0% 21.5%, 65.8% 22.5%, 67.2% 23.5%, 67.8% 24.5%, 68.3% 25.5%, 68.7% 26.5%, 69.0% 27.5%, 69.3% 28.5%, 69.5% 29.5%, 69.8% 30.5%, 70.3% 31.5%, 70.8% 32.5%, 71.3% 33.5%, 72.0% 34.5%, 72.3% 35.5%, 72.8% 36.5%, 73.7% 37.5%, 74.3% 38.5%, 75.0% 39.5%, 75.8% 40.5%, 76.5% 41.5%, 77.0% 42.5%, 77.5% 43.5%, 77.5% 44.5%, 77.0% 45.5%, 75.7% 46.5%, 75.7% 47.5%, 76.0% 48.5%, 100.0% 49.2%, 100.0% 100.0%, 0.0% 100.0%, 0.0% 49.2%, 23.5% 48.5%, 23.8% 47.5%, 23.8% 46.5%, 22.7% 45.5%, 22.3% 44.5%, 22.3% 43.5%, 22.8% 42.5%, 23.3% 41.5%, 23.8% 40.5%, 24.7% 39.5%, 25.3% 38.5%, 26.0% 37.5%, 26.8% 36.5%, 27.2% 35.5%, 27.3% 34.5%, 27.8% 33.5%, 28.3% 32.5%, 28.8% 31.5%, 29.2% 30.5%, 29.5% 29.5%, 29.8% 28.5%, 30.2% 27.5%, 30.5% 26.5%, 30.8% 25.5%, 31.3% 24.5%, 32.2% 23.5%, 33.7% 22.5%, 38.8% 21.5%, 40.7% 20.5%, 42.2% 19.5%, 44.8% 18.5%)'
  },
  {
    'id': 'O04',
    'cat': 'outerwear',
    'fason': 'Пальто',
    'group': 'coat',
    'name': 'Красное пальто',
    'color': 'red',
    'seasons': ['winter'],
    'styles': ['casual', 'business', 'festive'],
    'img': 'assets/clothes/outerwear/o04-red-coat.png',
    'bbox': [134, 222, 467, 667],
    'clip':
      'polygon(45.0% 0.0%, 55.3% 0.0%, 55.3% 18.5%, 57.3% 19.5%, 59.3% 20.5%, 62.0% 21.5%, 66.3% 22.5%, 67.7% 23.5%, 68.2% 24.5%, 68.5% 25.5%, 68.8% 26.5%, 69.2% 27.5%, 69.5% 28.5%, 69.8% 29.5%, 70.2% 30.5%, 70.3% 31.5%, 70.7% 32.5%, 71.0% 33.5%, 71.3% 34.5%, 71.7% 35.5%, 72.0% 36.5%, 72.5% 37.5%, 73.0% 38.5%, 73.5% 39.5%, 73.8% 40.5%, 74.3% 41.5%, 74.8% 42.5%, 76.3% 43.5%, 76.8% 44.5%, 76.3% 45.5%, 76.7% 46.5%, 77.2% 47.5%, 73.5% 48.5%, 68.5% 49.5%, 68.8% 50.5%, 69.3% 51.5%, 69.8% 52.5%, 70.0% 53.5%, 66.2% 54.5%, 100.0% 55.4%, 100.0% 100.0%, 0.0% 100.0%, 0.0% 55.4%, 33.7% 54.5%, 30.0% 53.5%, 30.0% 52.5%, 30.5% 51.5%, 31.0% 50.5%, 31.3% 49.5%, 26.2% 48.5%, 22.7% 47.5%, 23.2% 46.5%, 23.3% 45.5%, 23.0% 44.5%, 23.5% 43.5%, 25.0% 42.5%, 25.3% 41.5%, 25.8% 40.5%, 26.3% 39.5%, 26.8% 38.5%, 27.2% 37.5%, 27.7% 36.5%, 28.0% 35.5%, 28.3% 34.5%, 28.8% 33.5%, 29.2% 32.5%, 29.3% 31.5%, 29.8% 30.5%, 30.0% 29.5%, 30.3% 28.5%, 30.7% 27.5%, 31.0% 26.5%, 31.3% 25.5%, 31.8% 24.5%, 32.5% 23.5%, 33.7% 22.5%, 38.2% 21.5%, 40.7% 20.5%, 42.8% 19.5%, 45.0% 18.5%)'
  },
  {
    'id': 'O05',
    'cat': 'outerwear',
    'fason': 'Пальто',
    'group': 'coat',
    'name': 'Серое пальто',
    'color': 'gray',
    'seasons': ['winter'],
    'styles': ['business', 'casual'],
    'img': 'assets/clothes/outerwear/o05-gray-coat.png',
    'bbox': [137, 215, 460, 788],
    'clip':
      'polygon(44.8% 0.0%, 54.5% 0.0%, 54.5% 17.9%, 57.7% 18.9%, 59.2% 19.9%, 61.2% 20.9%, 63.8% 21.9%, 67.2% 22.9%, 68.3% 23.9%, 68.8% 24.9%, 69.3% 25.9%, 69.5% 26.9%, 69.7% 27.9%, 69.8% 28.9%, 69.8% 29.9%, 69.8% 30.9%, 69.8% 31.9%, 69.7% 32.9%, 69.5% 33.9%, 69.5% 34.9%, 69.8% 35.9%, 70.5% 36.9%, 71.0% 37.9%, 71.7% 38.9%, 72.3% 39.9%, 72.8% 40.9%, 73.5% 41.9%, 74.0% 42.9%, 74.3% 43.9%, 75.2% 44.9%, 75.7% 45.9%, 75.5% 46.9%, 75.8% 47.9%, 75.5% 48.9%, 68.3% 49.9%, 68.7% 50.9%, 69.2% 51.9%, 69.7% 52.9%, 70.2% 53.9%, 70.7% 54.9%, 71.0% 55.9%, 71.5% 56.9%, 71.8% 57.9%, 72.2% 58.9%, 72.5% 59.9%, 72.8% 60.9%, 73.2% 61.9%, 73.5% 62.9%, 72.8% 63.9%, 67.7% 64.9%, 100.0% 65.5%, 100.0% 100.0%, 0.0% 100.0%, 0.0% 65.5%, 31.5% 64.9%, 26.5% 63.9%, 25.8% 62.9%, 26.2% 61.9%, 26.5% 60.9%, 26.8% 59.9%, 27.2% 58.9%, 27.5% 57.9%, 27.8% 56.9%, 28.3% 55.9%, 28.7% 54.9%, 29.2% 53.9%, 29.7% 52.9%, 30.2% 51.9%, 30.7% 50.9%, 31.0% 49.9%, 23.8% 48.9%, 23.5% 47.9%, 23.8% 46.9%, 23.5% 45.9%, 24.2% 44.9%, 25.0% 43.9%, 25.3% 42.9%, 25.8% 41.9%, 26.5% 40.9%, 27.0% 39.9%, 27.7% 38.9%, 28.2% 37.9%, 28.8% 36.9%, 29.5% 35.9%, 29.7% 34.9%, 29.8% 33.9%, 29.7% 32.9%, 29.5% 31.9%, 29.5% 30.9%, 29.5% 29.9%, 29.5% 28.9%, 29.7% 27.9%, 29.8% 26.9%, 30.0% 25.9%, 30.5% 24.9%, 31.0% 23.9%, 32.0% 22.9%, 35.5% 21.9%, 38.2% 20.9%, 40.2% 19.9%, 41.7% 18.9%, 44.8% 17.9%)'
  },
  {
    'id': 'O06',
    'cat': 'outerwear',
    'fason': 'Пуховик',
    'group': 'puffer',
    'name': 'Фиолетовый пуховик',
    'color': 'purple',
    'seasons': ['winter'],
    'styles': ['casual', 'sport'],
    'img': 'assets/clothes/outerwear/o06-purple-puffer.png',
    'bbox': [118, 200, 481, 595],
    'clip':
      'polygon(40.3% 0.0%, 59.3% 0.0%, 59.3% 16.7%, 64.5% 17.7%, 66.7% 18.7%, 67.8% 19.7%, 68.7% 20.7%, 69.0% 21.7%, 68.8% 22.7%, 67.8% 23.7%, 66.8% 24.7%, 68.0% 25.7%, 69.0% 26.7%, 69.7% 27.7%, 70.3% 28.7%, 70.7% 29.7%, 70.5% 30.7%, 71.7% 31.7%, 72.5% 32.7%, 73.2% 33.7%, 73.5% 34.7%, 73.5% 35.7%, 74.2% 36.7%, 75.2% 37.7%, 75.8% 38.7%, 76.5% 39.7%, 77.0% 40.7%, 76.8% 41.7%, 78.0% 42.7%, 78.7% 43.7%, 79.3% 44.7%, 79.7% 45.7%, 79.5% 46.7%, 78.3% 47.7%, 78.5% 48.7%, 100.0% 49.5%, 100.0% 100.0%, 0.0% 100.0%, 0.0% 49.5%, 21.2% 48.7%, 21.3% 47.7%, 20.2% 46.7%, 20.0% 45.7%, 20.3% 44.7%, 21.0% 43.7%, 21.7% 42.7%, 22.8% 41.7%, 22.7% 40.7%, 23.0% 39.7%, 23.7% 38.7%, 24.5% 37.7%, 25.5% 36.7%, 26.0% 35.7%, 26.0% 34.7%, 26.5% 33.7%, 27.0% 32.7%, 27.8% 31.7%, 29.0% 30.7%, 28.8% 29.7%, 29.3% 28.7%, 30.0% 27.7%, 30.7% 26.7%, 31.7% 25.7%, 32.8% 24.7%, 31.7% 23.7%, 30.7% 22.7%, 30.3% 21.7%, 30.8% 20.7%, 31.7% 19.7%, 32.8% 18.7%, 35.0% 17.7%, 40.3% 16.7%)'
  },
  {
    'id': 'O07',
    'cat': 'outerwear',
    'fason': 'Пуховик',
    'group': 'puffer',
    'name': 'Белый пуховик',
    'color': 'white',
    'seasons': ['winter'],
    'styles': ['casual', 'sport'],
    'img': 'assets/clothes/outerwear/o07-white-puffer.png',
    'bbox': [117, 199, 482, 596],
    'clip':
      'polygon(40.7% 0.0%, 58.8% 0.0%, 58.8% 16.6%, 64.5% 17.6%, 66.7% 18.6%, 67.8% 19.6%, 68.7% 20.6%, 69.0% 21.6%, 68.8% 22.6%, 68.0% 23.6%, 66.8% 24.6%, 68.0% 25.6%, 69.0% 26.6%, 69.7% 27.6%, 70.3% 28.6%, 70.8% 29.6%, 70.7% 30.6%, 71.7% 31.6%, 72.5% 32.6%, 73.2% 33.6%, 73.5% 34.6%, 73.7% 35.6%, 74.2% 36.6%, 75.2% 37.6%, 76.0% 38.6%, 76.5% 39.6%, 77.0% 40.6%, 77.0% 41.6%, 78.0% 42.6%, 78.8% 43.6%, 79.3% 44.6%, 79.7% 45.6%, 79.7% 46.6%, 78.5% 47.6%, 78.7% 48.6%, 74.8% 49.6%, 100.0% 49.6%, 100.0% 100.0%, 0.0% 100.0%, 0.0% 49.6%, 24.8% 49.6%, 21.0% 48.6%, 21.2% 47.6%, 20.0% 46.6%, 20.0% 45.6%, 20.3% 44.6%, 21.0% 43.6%, 21.7% 42.6%, 22.7% 41.6%, 22.5% 40.6%, 23.0% 39.6%, 23.7% 38.6%, 24.5% 37.6%, 25.5% 36.6%, 25.8% 35.6%, 26.0% 34.6%, 26.3% 33.6%, 27.0% 32.6%, 27.8% 31.6%, 28.8% 30.6%, 28.8% 29.6%, 29.3% 28.6%, 30.0% 27.6%, 30.7% 26.6%, 31.7% 25.6%, 32.8% 24.6%, 31.5% 23.6%, 30.5% 22.6%, 30.3% 21.6%, 30.8% 20.6%, 31.7% 19.6%, 32.8% 18.6%, 35.0% 17.6%, 40.7% 16.6%)'
  }
];
