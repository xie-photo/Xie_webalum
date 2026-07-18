export const albums = [
  {
    slug: "daily",
    title: "一次日常",
    englishTitle: "An Ordinary Day",
    year: "2026",
    date: "2026.07",
    location: "城市日常",
    description: "电影院、食物与偶然遇见的颜色。一段没有目的地的日常散步。",
    cover: "02",
    photos: [
      {
        id: "01",
        file: "daily-01",
        alt: "暖色灯光下陈列整齐的寿司",
        caption: "晚餐之前",
        layout: "medium-left"
      },
      {
        id: "02",
        file: "daily-02",
        alt: "红色霓虹字与餐厅里用餐的人群",
        caption: "城市里的烟火气",
        layout: "wide"
      },
      {
        id: "03",
        file: "daily-03",
        alt: "昏暗电影院中从座位望向银幕",
        caption: "开场之前",
        layout: "medium-right"
      },
      {
        id: "04",
        file: "daily-04",
        alt: "手中拿着刚咬过一口的鲷鱼烧",
        caption: "一口热甜",
        layout: "small-left"
      },
      {
        id: "05",
        file: "daily-05",
        alt: "冰淇淋杯上装饰着白色小熊",
        caption: "短暂的停留",
        layout: "small-right"
      },
      {
        id: "06",
        file: "daily-06",
        alt: "Hello Kitty 靠近一部红色电话",
        caption: "请稍候再拨",
        layout: "wide"
      }
    ]
  },
  {
    slug: "trip",
    title: "出去玩",
    englishTitle: "Out for a While",
    year: "2026",
    date: "2026.07",
    location: "途中",
    description: "暮色落在屋檐与木构之间，光线把熟悉的建筑变成另一种轮廓。",
    cover: "02",
    photos: [
      {
        id: "01",
        file: "trip-01",
        alt: "金色夕光照亮悬挂红灯笼的传统建筑",
        caption: "灯笼亮起之前",
        layout: "medium-left"
      },
      {
        id: "02",
        file: "trip-02",
        alt: "夕阳勾勒出传统建筑屋檐和立柱",
        caption: "光沿着屋檐经过",
        layout: "medium-right"
      }
    ]
  }
];

export function getAlbum(slug) {
  return albums.find((album) => album.slug === slug);
}

export function getPhoto(album, id) {
  return album?.photos.find((photo) => photo.id === id);
}

export function photoBase(album, photo) {
  return `assets/images/${album.slug}/${photo.file}`;
}
