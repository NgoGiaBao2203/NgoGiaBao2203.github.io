// Content of the photography page. Photo sizes: <name>-640.webp, <name>-1280.webp, <name>-2000.webp.
export const photos = [
  { name: 'graduation-friends', altKey: 'photos.friends', layout: 'wide', width: 1280, height: 853, large: 2000 },
  { name: 'graduation-portrait', altKey: 'photos.aoDai', layout: 'tall', width: 1280, height: 1917, large: 1280 },
  { name: 'portrait', altKey: 'photos.portrait', layout: 'half', width: 1280, height: 855, large: 2000 },
  { name: 'graduation-diploma', altKey: 'photos.diploma', layout: 'half', width: 1280, height: 853, large: 2000 },
  { name: 'garden-house', altKey: 'photos.gardenHouse', layout: 'full', width: 1280, height: 854, large: 2000 },
];

export const mediaSkills = [
  {
    title: { en: 'Events', vi: 'Sự kiện' },
    text: {
      en: 'Activities, stage and backstage. I also arrange people for group photos.',
      vi: 'Chụp hoạt động, sân khấu, hậu trường. Sắp xếp đội hình khi chụp ảnh nhóm.',
    },
  },
  {
    title: { en: 'Portraits, couples, graduations', vi: 'Chân dung, cặp đôi, kỷ yếu' },
    text: {
      en: 'Outdoors in natural light, with a flash when it is too dark.',
      vi: 'Chụp ngoài trời với ánh sáng tự nhiên, thiếu sáng thì dùng thêm đèn.',
    },
  },
  {
    title: { en: 'Editing', vi: 'Hậu kỳ' },
    text: {
      en: 'I select and grade photos in Lightroom and Photoshop, and edit video in Premiere Pro and DaVinci Resolve.',
      vi: 'Lọc ảnh, chỉnh màu bằng Lightroom và Photoshop. Dựng video bằng Premiere Pro và DaVinci Resolve.',
    },
  },
  {
    title: { en: 'Online media team', vi: 'Truyền thông online' },
    text: {
      en: 'Picking photos and posting while the event is still going on.',
      vi: 'Chọn ảnh và đăng bài ngay khi sự kiện đang diễn ra.',
    },
  },
];

// Newest first. To change a picture, replace assets/img/events/<image>.webp (698 x 330 or the same ratio).
export const jobs = [
  {
    title: { en: 'Đêm Hội Trăng Rằm', vi: 'Đêm Hội Trăng Rằm' },
    meta: { en: '20/09/2026, Lưu Hữu Phước Park', vi: '20/09/2026, Công viên Lưu Hữu Phước' },
    text: {
      en: 'I photographed the performances, activities and gift giving, so the fan page had photos to post in time.',
      vi: 'Chụp văn nghệ, giao lưu và trao quà, gửi ảnh kịp cho fanpage đăng.',
    },
    image: 'dem-hoi-trang-ram',
    url: 'https://www.facebook.com/demhoitrangramnsmt',
  },
  {
    title: { en: 'Đổi Rác Lấy Quà Cần Thơ', vi: 'Đổi Rác Lấy Quà Cần Thơ' },
    meta: { en: '31/05/2026, Lưu Hữu Phước Park', vi: '31/05/2026, Công viên Lưu Hữu Phước' },
    text: {
      en: 'I photographed the volunteers and the people who came to trade waste for gifts, then helped choose photos for the fan page.',
      vi: 'Chụp tình nguyện viên và người dân đến đổi rác lấy quà, phụ chọn ảnh đăng lên fanpage.',
    },
    image: 'doi-rac-lay-qua',
    url: 'https://www.facebook.com/doiraclayquacantho',
  },
  {
    title: { en: 'Xuân Yêu Thương', vi: 'Xuân Yêu Thương' },
    meta: {
      en: '07/02/2026, Mỹ Khánh, Lưu Hữu Phước Park and the City People’s Committee',
      vi: '07/02/2026, KDL Mỹ Khánh, Công viên Lưu Hữu Phước và UBND TP. Cần Thơ',
    },
    text: {
      en: 'I took photos all day at every stop and arranged the groups for their souvenir pictures.',
      vi: 'Chụp ảnh cả ngày ở các điểm, sắp xếp đội hình cho từng nhóm chụp lưu niệm.',
    },
    image: 'xuan-yeu-thuong',
    url: 'https://www.facebook.com/xuanyeuthuongct',
  },
];
