# Website Daechang Vietnam · AI-Agent hub

Trang web tĩnh một tệp (`index.html`, HTML + CSS + JavaScript thuần, không framework, không cần cài gói).

Gồm: tổng quan, hành trình HĐQT, 9 phân hệ phòng ban có AI-Agent, trang sản phẩm
(gối cầu, khe co giãn, tường chống ồn, lưới chống xói) kèm yêu cầu báo giá, và trợ lý Jarvis.

## Build

```bash
npm run build:daechang
```

Lệnh kiểm tra cú pháp script trong trang rồi chép ra `dist/daechang-site/index.html`.
Thư mục đó đưa thẳng lên bất kỳ hosting tĩnh nào (GitHub Pages, Netlify, Vercel, Hostinger…).

Xem nhanh: mở `sites/daechang/index.html` bằng trình duyệt.

## Jarvis

Jarvis gọi Claude qua `window.claude`, chỉ có khi trang chạy dưới dạng artifact trên claude.ai.
Trên hosting thường, Jarvis ở chế độ xem trước và chỉ trả lời các câu hỏi gợi ý có sẵn.

## Nguồn nội dung sản phẩm

Chủng loại gối cầu, khe co giãn, tường chống ồn đối chiếu với danh mục tại
https://daechangvietnam.com/san-pham/ (12/2026). Lưới chống xói chưa có trên website chính thức,
nội dung lấy theo mô tả của nhà máy.
