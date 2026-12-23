// Interface text in Vietnamese. Keep the same keys as en.js.
export const vi = {
  'common.skip': 'Đến nội dung chính',
  'common.language': 'Ngôn ngữ',

  'nav.label': 'Điều hướng chính',
  'nav.experience': 'Kinh nghiệm',
  'nav.projects': 'Dự án',
  'nav.skills': 'Kỹ năng',
  'nav.photography': 'Nhiếp ảnh',

  'hero.title': 'Tôi là Ngô Gia Bảo, lập trình viên phần mềm thiên về backend.',
  'hero.lead':
    'Tôi xây dựng API bằng Java Spring Boot và ASP.NET Core, và làm luôn giao diện React khi dự án cần. Tôi là sinh viên năm cuối ngành Công nghệ Thông tin ở Cần Thơ, đang tìm vị trí thực tập Backend Developer.',
  'hero.projects': 'Xem dự án',
  'hero.email': 'Gửi email cho tôi',

  'receipt.sample': 'Hóa đơn mẫu',
  'receipt.code': 'Số',
  'receipt.table': 'Bàn 5',
  'receipt.staff': 'Nhân viên',
  'receipt.total': 'Tổng cộng',
  'receipt.table.occupied': 'có khách',
  'receipt.table.available': 'trống',
  'receipt.status.unpaid': 'Chưa thanh toán',
  'receipt.status.paid': 'ĐÃ THANH TOÁN',
  'receipt.status.cancelled': 'ĐÃ HỦY',

  'request.title': 'Thử thanh toán hóa đơn này',
  'request.help':
    'Chọn người gửi yêu cầu và việc họ muốn làm. Mỗi yêu cầu đi qua đúng các tầng và quy tắc trong backend dự án quán cà phê của tôi.',
  'request.actor': 'Người gửi yêu cầu',
  'request.actor.creator': 'An, nhân viên đã tạo hóa đơn này',
  'request.actor.colleague': 'Bình, một nhân viên khác',
  'request.actor.manager': 'Quản lý chi nhánh',
  'request.action.pay': 'Thanh toán',
  'request.action.cancel': 'Hủy',
  'request.action.print': 'In hóa đơn',
  'request.action.create': 'Hóa đơn mới',
  'request.source': 'Phần này chạy ngay trong trình duyệt với dữ liệu mẫu. Mã nguồn thật:',

  'trace.role': 'Chủ quán, quản lý và nhân viên đều được gọi API này. Vai trò hợp lệ.',
  'trace.create.service': 'Mở transaction. Hóa đơn mới luôn ở trạng thái chưa thanh toán, client không được chọn.',
  'trace.create.validator': 'Bàn đang trống và mọi đơn giá khớp với thực đơn hiện tại.',
  'trace.create.mapper': 'Lưu hóa đơn và các món. Bàn 5 chuyển sang có khách.',
  'trace.pay.service': 'Mở transaction. Trạng thái mới do server quyết định, không phải client.',
  'trace.cancel.service': 'Mở transaction. Trạng thái mới do server quyết định, không phải client.',
  'trace.status.validator': 'Khóa hóa đơn, rồi kiểm tra chi nhánh, người tạo và trạng thái. Tất cả hợp lệ.',
  'trace.status.validator.owner': 'Nhân viên chỉ được đổi hóa đơn do chính mình tạo. Dừng tại đây.',
  'trace.status.validator.final': 'Hóa đơn đã thanh toán hoặc đã hủy nên không đổi được nữa. Dừng tại đây.',
  'trace.status.mapper': 'Chỉ cập nhật khi hóa đơn vẫn chưa thanh toán, sau đó trả bàn 5 về trống.',
  'trace.print.mapper': 'Lấy hóa đơn, tên chi nhánh và các món.',
  'trace.print.service': 'Nhân viên nào của chi nhánh cũng in được, và hóa đơn đã thanh toán. Hợp lệ.',
  'trace.print.service.unpaid': 'Chỉ in được hóa đơn đã thanh toán. Dừng tại đây.',
  'trace.print.writer': 'Vẽ hóa đơn khổ 80 mm thành tệp PDF.',
  'trace.skipped': 'Không chạy tới. Cơ sở dữ liệu không thay đổi.',

  'experience.title': 'Kinh nghiệm',

  'projects.title': 'Dự án',
  'projects.time': 'Thời gian',
  'projects.role': 'Phần tôi làm',
  'projects.stack': 'Công nghệ',
  'projects.size': 'Quy mô',
  'projects.more': 'Các sản phẩm khác',

  'skills.title': 'Kỹ năng và nơi tôi đã dùng',

  'about.title': 'Về tôi',
  'about.now':
    'Tôi thích đọc kỹ yêu cầu rồi chuyển thành code mà người khác đọc hiểu được: mỗi chức năng một class, quy tắc nghiệp vụ đặt ở server, test đi kèm.',
  'about.next':
    'Mục tiêu gần của tôi là nắm quy trình làm việc của một đội phát triển sản phẩm thật và trở thành một junior engineer đáng tin cậy. Về lâu dài, tôi muốn trở thành senior engineer chuyên thiết kế những hệ thống có khả năng mở rộng.',
  'about.studyLabel': 'Học vấn',
  'about.study': 'Công nghệ Thông tin, Trường Đại học Nam Cần Thơ. Dự kiến tốt nghiệp năm 2027.',
  'about.languageLabel': 'Ngôn ngữ',
  'about.language': 'Tiếng Việt (bản ngữ), tiếng Anh (VSTEP bậc 3, B1, 10/2025).',

  'side.title': 'Tôi cũng chụp ảnh',
  'side.text':
    'Ba năm qua tôi chụp sự kiện, chân dung, kỷ yếu và tham gia đội truyền thông online cho các hoạt động cộng đồng ở Cần Thơ.',
  'side.link': 'Mở trang nhiếp ảnh',

  'contact.title': 'Bạn đang tuyển thực tập backend?',
  'contact.lead': 'Email là cách liên hệ với tôi nhanh nhất.',
  'contact.note': 'Ngô Gia Bảo, Cần Thơ, Việt Nam. Trang được viết bằng HTML, CSS và JavaScript thuần.',

  'media.title': 'Ảnh về con người, sự kiện và những góc yên tĩnh',
  'media.lead':
    'Lập trình là công việc chính của tôi. Nhiếp ảnh là việc tôi làm song song suốt ba năm qua: sự kiện, chân dung, cặp đôi và kỷ yếu.',
  'media.gallery': 'Ảnh chọn lọc',
  'media.viewer': 'Ảnh',
  'media.previous': 'Trước',
  'media.next': 'Sau',
  'media.close': 'Đóng',
  'media.skillsTitle': 'Việc tôi làm trong một buổi chụp',
  'media.eventsTitle': 'Hoạt động cộng đồng ở Cần Thơ',
  'media.eventsLead': 'Tôi tham gia đội truyền thông online của các chương trình này với vai trò chụp ảnh.',
  'media.contactTitle': 'Bạn cần người chụp ảnh?',
  'media.contactLead': 'Gửi tôi ngày, địa điểm và điều bạn muốn lưu lại.',

  'photos.couple': 'Một cặp đôi cười đùa trước gian bếp lá, bên dây phơi quần áo',
  'photos.friends': 'Bốn người bạn nắm tay nhau trong ngày tốt nghiệp',
  'photos.aoDai': 'Cô gái mặc áo dài trắng mỉm cười giữa sân trường',
  'photos.diploma': 'Đôi tay cầm tấm bằng tốt nghiệp đại học màu đỏ',
  'photos.portrait': 'Cô gái trong lều, cầm quả thông bên giỏ mây',
  'photos.gardenHouse': 'Ngôi nhà gỗ nhỏ giữa vườn tre',
};
