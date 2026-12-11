// 全球城市数据（含分级，用于缩放时逐级显示）
const CITIES = [
  {
    name: '北京',
    country: '中国',
    lat: 39.9042,
    lon: 116.4074,
    tier: 1
  },
  {
    name: '上海',
    country: '中国',
    lat: 31.2304,
    lon: 121.4737,
    tier: 1
  },
  {
    name: '香港',
    country: '中国',
    lat: 22.3193,
    lon: 114.1694,
    tier: 1
  },
  {
    name: '东京',
    country: '日本',
    lat: 35.6762,
    lon: 139.6503,
    tier: 1
  },
  {
    name: '首尔',
    country: '韩国',
    lat: 37.5665,
    lon: 126.978,
    tier: 1
  },
  {
    name: '新加坡',
    country: '新加坡',
    lat: 1.3521,
    lon: 103.8198,
    tier: 1
  },
  {
    name: '孟买',
    country: '印度',
    lat: 19.076,
    lon: 72.8777,
    tier: 1
  },
  {
    name: '迪拜',
    country: '阿联酋',
    lat: 25.2048,
    lon: 55.2708,
    tier: 1
  },
  {
    name: '莫斯科',
    country: '俄罗斯',
    lat: 55.7558,
    lon: 37.6173,
    tier: 1
  },
  {
    name: '伦敦',
    country: '英国',
    lat: 51.5072,
    lon: -0.1276,
    tier: 1
  },
  {
    name: '巴黎',
    country: '法国',
    lat: 48.8566,
    lon: 2.3522,
    tier: 1
  },
  {
    name: '开罗',
    country: '埃及',
    lat: 30.0444,
    lon: 31.2357,
    tier: 1
  },
  {
    name: '拉各斯',
    country: '尼日利亚',
    lat: 6.5244,
    lon: 3.3792,
    tier: 1
  },
  {
    name: '约翰内斯堡',
    country: '南非',
    lat: -26.2041,
    lon: 28.0473,
    tier: 1
  },
  {
    name: '纽约',
    country: '美国',
    lat: 40.7128,
    lon: -74.006,
    tier: 1
  },
  {
    name: '洛杉矶',
    country: '美国',
    lat: 34.0522,
    lon: -118.2437,
    tier: 1
  },
  {
    name: '墨西哥城',
    country: '墨西哥',
    lat: 19.4326,
    lon: -99.1332,
    tier: 1
  },
  {
    name: '圣保罗',
    country: '巴西',
    lat: -23.5505,
    lon: -46.6333,
    tier: 1
  },
  {
    name: '布宜诺斯艾利斯',
    country: '阿根廷',
    lat: -34.6037,
    lon: -58.3816,
    tier: 1
  },
  {
    name: '悉尼',
    country: '澳大利亚',
    lat: -33.8688,
    lon: 151.2093,
    tier: 1
  },
  {
    name: '广州',
    country: '中国',
    lat: 23.1291,
    lon: 113.2644,
    tier: 2
  },
  {
    name: '深圳',
    country: '中国',
    lat: 22.5431,
    lon: 114.0579,
    tier: 2
  },
  {
    name: '成都',
    country: '中国',
    lat: 30.5728,
    lon: 104.0668,
    tier: 2
  },
  {
    name: '重庆',
    country: '中国',
    lat: 29.563,
    lon: 106.5516,
    tier: 2
  },
  {
    name: '杭州',
    country: '中国',
    lat: 30.2741,
    lon: 120.1551,
    tier: 2
  },
  {
    name: '武汉',
    country: '中国',
    lat: 30.5928,
    lon: 114.3055,
    tier: 2
  },
  {
    name: '西安',
    country: '中国',
    lat: 34.3416,
    lon: 108.9398,
    tier: 2
  },
  {
    name: '南京',
    country: '中国',
    lat: 32.0603,
    lon: 118.7969,
    tier: 2
  },
  {
    name: '天津',
    country: '中国',
    lat: 39.0842,
    lon: 117.2009,
    tier: 2
  },
  {
    name: '台北',
    country: '中国',
    lat: 25.033,
    lon: 121.5654,
    tier: 2
  },
  {
    name: '大阪',
    country: '日本',
    lat: 34.6937,
    lon: 135.5023,
    tier: 2
  },
  {
    name: '曼谷',
    country: '泰国',
    lat: 13.7563,
    lon: 100.5018,
    tier: 2
  },
  {
    name: '雅加达',
    country: '印度尼西亚',
    lat: -6.2088,
    lon: 106.8456,
    tier: 2
  },
  {
    name: '马尼拉',
    country: '菲律宾',
    lat: 14.5995,
    lon: 120.9842,
    tier: 2
  },
  {
    name: '河内',
    country: '越南',
    lat: 21.0278,
    lon: 105.8342,
    tier: 2
  },
  {
    name: '胡志明市',
    country: '越南',
    lat: 10.8231,
    lon: 106.6297,
    tier: 2
  },
  {
    name: '吉隆坡',
    country: '马来西亚',
    lat: 3.139,
    lon: 101.6869,
    tier: 2
  },
  {
    name: '新德里',
    country: '印度',
    lat: 28.6139,
    lon: 77.209,
    tier: 2
  },
  {
    name: '加尔各答',
    country: '印度',
    lat: 22.5726,
    lon: 88.3639,
    tier: 2
  },
  {
    name: '班加罗尔',
    country: '印度',
    lat: 12.9716,
    lon: 77.5946,
    tier: 2
  },
  {
    name: '卡拉奇',
    country: '巴基斯坦',
    lat: 24.8607,
    lon: 67.0011,
    tier: 2
  },
  {
    name: '达卡',
    country: '孟加拉国',
    lat: 23.8103,
    lon: 90.4125,
    tier: 2
  },
  {
    name: '伊斯坦布尔',
    country: '土耳其',
    lat: 41.0082,
    lon: 28.9784,
    tier: 2
  },
  {
    name: '德黑兰',
    country: '伊朗',
    lat: 35.6892,
    lon: 51.389,
    tier: 2
  },
  {
    name: '利雅得',
    country: '沙特阿拉伯',
    lat: 24.7136,
    lon: 46.6753,
    tier: 2
  },
  {
    name: '内罗毕',
    country: '肯尼亚',
    lat: -1.2921,
    lon: 36.8219,
    tier: 2
  },
  {
    name: '开普敦',
    country: '南非',
    lat: -33.9249,
    lon: 18.4241,
    tier: 2
  },
  {
    name: '卡萨布兰卡',
    country: '摩洛哥',
    lat: 33.5731,
    lon: -7.5898,
    tier: 2
  },
  {
    name: '柏林',
    country: '德国',
    lat: 52.52,
    lon: 13.405,
    tier: 2
  },
  {
    name: '慕尼黑',
    country: '德国',
    lat: 48.1351,
    lon: 11.582,
    tier: 2
  },
  {
    name: '罗马',
    country: '意大利',
    lat: 41.9028,
    lon: 12.4964,
    tier: 2
  },
  {
    name: '马德里',
    country: '西班牙',
    lat: 40.4168,
    lon: -3.7038,
    tier: 2
  },
  {
    name: '巴塞罗那',
    country: '西班牙',
    lat: 41.3851,
    lon: 2.1734,
    tier: 2
  },
  {
    name: '阿姆斯特丹',
    country: '荷兰',
    lat: 52.3676,
    lon: 4.9041,
    tier: 2
  },
  {
    name: '布鲁塞尔',
    country: '比利时',
    lat: 50.8503,
    lon: 4.3517,
    tier: 2
  },
  {
    name: '维也纳',
    country: '奥地利',
    lat: 48.2082,
    lon: 16.3738,
    tier: 2
  },
  {
    name: '布拉格',
    country: '捷克',
    lat: 50.0755,
    lon: 14.4378,
    tier: 2
  },
  {
    name: '华沙',
    country: '波兰',
    lat: 52.2297,
    lon: 21.0122,
    tier: 2
  },
  {
    name: '基辅',
    country: '乌克兰',
    lat: 50.4501,
    lon: 30.5234,
    tier: 2
  },
  {
    name: '圣彼得堡',
    country: '俄罗斯',
    lat: 59.9311,
    lon: 30.3609,
    tier: 2
  },
  {
    name: '斯德哥尔摩',
    country: '瑞典',
    lat: 59.3293,
    lon: 18.0686,
    tier: 2
  },
  {
    name: '奥斯陆',
    country: '挪威',
    lat: 59.9139,
    lon: 10.7522,
    tier: 2
  },
  {
    name: '哥本哈根',
    country: '丹麦',
    lat: 55.6761,
    lon: 12.5683,
    tier: 2
  },
  {
    name: '苏黎世',
    country: '瑞士',
    lat: 47.3769,
    lon: 8.5417,
    tier: 2
  },
  {
    name: '雅典',
    country: '希腊',
    lat: 37.9838,
    lon: 23.7275,
    tier: 2
  },
  {
    name: '里斯本',
    country: '葡萄牙',
    lat: 38.7223,
    lon: -9.1393,
    tier: 2
  },
  {
    name: '芝加哥',
    country: '美国',
    lat: 41.8781,
    lon: -87.6298,
    tier: 2
  },
  {
    name: '旧金山',
    country: '美国',
    lat: 37.7749,
    lon: -122.4194,
    tier: 2
  },
  {
    name: '西雅图',
    country: '美国',
    lat: 47.6062,
    lon: -122.3321,
    tier: 2
  },
  {
    name: '华盛顿',
    country: '美国',
    lat: 38.9072,
    lon: -77.0369,
    tier: 2
  },
  {
    name: '波士顿',
    country: '美国',
    lat: 42.3601,
    lon: -71.0589,
    tier: 2
  },
  {
    name: '迈阿密',
    country: '美国',
    lat: 25.7617,
    lon: -80.1918,
    tier: 2
  },
  {
    name: '多伦多',
    country: '加拿大',
    lat: 43.6532,
    lon: -79.3832,
    tier: 2
  },
  {
    name: '温哥华',
    country: '加拿大',
    lat: 49.2827,
    lon: -123.1207,
    tier: 2
  },
  {
    name: '波哥大',
    country: '哥伦比亚',
    lat: 4.711,
    lon: -74.0721,
    tier: 2
  },
  {
    name: '利马',
    country: '秘鲁',
    lat: -12.0464,
    lon: -77.0428,
    tier: 2
  },
  {
    name: '圣地亚哥',
    country: '智利',
    lat: -33.4489,
    lon: -70.6693,
    tier: 2
  },
  {
    name: '里约热内卢',
    country: '巴西',
    lat: -22.9068,
    lon: -43.1729,
    tier: 2
  },
  {
    name: '墨尔本',
    country: '澳大利亚',
    lat: -37.8136,
    lon: 144.9631,
    tier: 2
  },
  {
    name: '珀斯',
    country: '澳大利亚',
    lat: -31.9505,
    lon: 115.8605,
    tier: 2
  },
  {
    name: '奥克兰',
    country: '新西兰',
    lat: -36.8485,
    lon: 174.7633,
    tier: 2
  },
  {
    name: '苏州',
    country: '中国',
    lat: 31.2989,
    lon: 120.5853,
    tier: 3
  },
  {
    name: '青岛',
    country: '中国',
    lat: 36.0671,
    lon: 120.3826,
    tier: 3
  },
  {
    name: '大连',
    country: '中国',
    lat: 38.914,
    lon: 121.6147,
    tier: 3
  },
  {
    name: '厦门',
    country: '中国',
    lat: 24.4798,
    lon: 118.0894,
    tier: 3
  },
  {
    name: '昆明',
    country: '中国',
    lat: 25.0389,
    lon: 102.7183,
    tier: 3
  },
  {
    name: '长沙',
    country: '中国',
    lat: 28.2282,
    lon: 112.9388,
    tier: 3
  },
  {
    name: '郑州',
    country: '中国',
    lat: 34.7466,
    lon: 113.6254,
    tier: 3
  },
  {
    name: '沈阳',
    country: '中国',
    lat: 41.8057,
    lon: 123.4315,
    tier: 3
  },
  {
    name: '哈尔滨',
    country: '中国',
    lat: 45.8038,
    lon: 126.5349,
    tier: 3
  },
  {
    name: '乌鲁木齐',
    country: '中国',
    lat: 43.8256,
    lon: 87.6168,
    tier: 3
  },
  {
    name: '拉萨',
    country: '中国',
    lat: 29.652,
    lon: 91.1721,
    tier: 3
  },
  {
    name: '澳门',
    country: '中国',
    lat: 22.1987,
    lon: 113.5439,
    tier: 3
  },
  {
    name: '高雄',
    country: '中国',
    lat: 22.6273,
    lon: 120.3014,
    tier: 3
  },
  {
    name: '釜山',
    country: '韩国',
    lat: 35.1796,
    lon: 129.0756,
    tier: 3
  },
  {
    name: '名古屋',
    country: '日本',
    lat: 35.1815,
    lon: 136.9066,
    tier: 3
  },
  {
    name: '札幌',
    country: '日本',
    lat: 43.0618,
    lon: 141.3545,
    tier: 3
  },
  {
    name: '清迈',
    country: '泰国',
    lat: 18.7883,
    lon: 98.9853,
    tier: 3
  },
  {
    name: '金边',
    country: '柬埔寨',
    lat: 11.5564,
    lon: 104.9282,
    tier: 3
  },
  {
    name: '仰光',
    country: '缅甸',
    lat: 16.8409,
    lon: 96.1735,
    tier: 3
  },
  {
    name: '科伦坡',
    country: '斯里兰卡',
    lat: 6.9271,
    lon: 79.8612,
    tier: 3
  },
  {
    name: '阿布扎比',
    country: '阿联酋',
    lat: 24.4539,
    lon: 54.3773,
    tier: 3
  },
  {
    name: '多哈',
    country: '卡塔尔',
    lat: 25.2854,
    lon: 51.531,
    tier: 3
  },
  {
    name: '安卡拉',
    country: '土耳其',
    lat: 39.9334,
    lon: 32.8597,
    tier: 3
  },
  {
    name: '亚的斯亚贝巴',
    country: '埃塞俄比亚',
    lat: 9.03,
    lon: 38.74,
    tier: 3
  },
  {
    name: '阿尔及尔',
    country: '阿尔及利亚',
    lat: 36.7538,
    lon: 3.0588,
    tier: 3
  },
  {
    name: '突尼斯',
    country: '突尼斯',
    lat: 36.8065,
    lon: 10.1815,
    tier: 3
  },
  {
    name: '金沙萨',
    country: '刚果（金）',
    lat: -4.4419,
    lon: 15.2663,
    tier: 3
  },
  {
    name: '罗安达',
    country: '安哥拉',
    lat: -8.839,
    lon: 13.2894,
    tier: 3
  },
  {
    name: '哈拉雷',
    country: '津巴布韦',
    lat: -17.8252,
    lon: 31.0335,
    tier: 3
  },
  {
    name: '赫尔辛基',
    country: '芬兰',
    lat: 60.1699,
    lon: 24.9384,
    tier: 3
  },
  {
    name: '都柏林',
    country: '爱尔兰',
    lat: 53.3498,
    lon: -6.2603,
    tier: 3
  },
  {
    name: '爱丁堡',
    country: '英国',
    lat: 55.9533,
    lon: -3.1883,
    tier: 3
  },
  {
    name: '米兰',
    country: '意大利',
    lat: 45.4642,
    lon: 9.19,
    tier: 3
  },
  {
    name: '那不勒斯',
    country: '意大利',
    lat: 40.8518,
    lon: 14.2681,
    tier: 3
  },
  {
    name: '汉堡',
    country: '德国',
    lat: 53.5511,
    lon: 9.9937,
    tier: 3
  },
  {
    name: '法兰克福',
    country: '德国',
    lat: 50.1109,
    lon: 8.6821,
    tier: 3
  },
  {
    name: '克拉科夫',
    country: '波兰',
    lat: 50.0647,
    lon: 19.945,
    tier: 3
  },
  {
    name: '布达佩斯',
    country: '匈牙利',
    lat: 47.4979,
    lon: 19.0402,
    tier: 3
  },
  {
    name: '贝尔格莱德',
    country: '塞尔维亚',
    lat: 44.7866,
    lon: 20.4489,
    tier: 3
  },
  {
    name: '布加勒斯特',
    country: '罗马尼亚',
    lat: 44.4268,
    lon: 26.1025,
    tier: 3
  },
  {
    name: '索非亚',
    country: '保加利亚',
    lat: 42.6977,
    lon: 23.3219,
    tier: 3
  },
  {
    name: '马斯喀特',
    country: '阿曼',
    lat: 23.588,
    lon: 58.3829,
    tier: 3
  },
  {
    name: '海得拉巴',
    country: '印度',
    lat: 17.385,
    lon: 78.4867,
    tier: 3
  },
  {
    name: '金奈',
    country: '印度',
    lat: 13.0827,
    lon: 80.2707,
    tier: 3
  },
  {
    name: '拉合尔',
    country: '巴基斯坦',
    lat: 31.5204,
    lon: 74.3587,
    tier: 3
  },
  {
    name: '加德满都',
    country: '尼泊尔',
    lat: 27.7172,
    lon: 85.324,
    tier: 3
  },
  {
    name: '惠灵顿',
    country: '新西兰',
    lat: -41.2866,
    lon: 174.7756,
    tier: 3
  },
  {
    name: '布里斯班',
    country: '澳大利亚',
    lat: -27.4698,
    lon: 153.0251,
    tier: 3
  },
  {
    name: '阿德莱德',
    country: '澳大利亚',
    lat: -34.9285,
    lon: 138.6007,
    tier: 3
  },
  {
    name: '蒙特利尔',
    country: '加拿大',
    lat: 45.5019,
    lon: -73.5674,
    tier: 3
  },
  {
    name: '卡尔加里',
    country: '加拿大',
    lat: 51.0447,
    lon: -114.0719,
    tier: 3
  },
  {
    name: '休斯敦',
    country: '美国',
    lat: 29.7604,
    lon: -95.3698,
    tier: 3
  },
  {
    name: '达拉斯',
    country: '美国',
    lat: 32.7767,
    lon: -96.797,
    tier: 3
  },
  {
    name: '丹佛',
    country: '美国',
    lat: 39.7392,
    lon: -104.9903,
    tier: 3
  },
  {
    name: '拉斯维加斯',
    country: '美国',
    lat: 36.1699,
    lon: -115.1398,
    tier: 3
  },
  {
    name: '亚特兰大',
    country: '美国',
    lat: 33.749,
    lon: -84.388,
    tier: 3
  },
  {
    name: '哈瓦那',
    country: '古巴',
    lat: 23.1136,
    lon: -82.3666,
    tier: 3
  },
  {
    name: '基多',
    country: '厄瓜多尔',
    lat: -0.1807,
    lon: -78.4678,
    tier: 3
  },
  {
    name: '加拉加斯',
    country: '委内瑞拉',
    lat: 10.4806,
    lon: -66.9036,
    tier: 3
  },
  {
    name: '蒙得维的亚',
    country: '乌拉圭',
    lat: -34.9011,
    lon: -56.1645,
    tier: 3
  },
  {
    name: '巴西利亚',
    country: '巴西',
    lat: -15.7939,
    lon: -47.8828,
    tier: 3
  },
  {
    name: '危地马拉城',
    country: '危地马拉',
    lat: 14.6349,
    lon: -90.5069,
    tier: 3
  }
];
