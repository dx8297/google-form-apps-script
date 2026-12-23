# Tạo Google Form trắc nghiệm bằng Google Apps Script

Repository lưu trữ hướng dẫn, mã nguồn mẫu và prompt để chuyển tài liệu trắc nghiệm thành Google Form tự chấm điểm bằng Google Apps Script.

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Cấu trúc repository](#cấu-trúc-repository)
- [Yêu cầu](#yêu-cầu)
- [Quy trình thực hiện](#quy-trình-thực-hiện)
- [Tùy chỉnh biểu mẫu](#tùy-chỉnh-biểu-mẫu)
- [Kiểm tra dữ liệu câu hỏi](#kiểm-tra-dữ-liệu-câu-hỏi)
- [Lưu ý bảo mật và vận hành](#lưu-ý-bảo-mật-và-vận-hành)
- [Tài liệu](#tài-liệu)
- [Tác giả và nguồn](#tác-giả-và-nguồn)

## Giới thiệu

Dự án hướng dẫn tạo Google Form dạng bài kiểm tra từ một danh sách câu hỏi trắc nghiệm. Quy trình gồm:

1. Chuẩn hóa tài liệu câu hỏi thành dữ liệu JavaScript.
2. Tạo dự án Google Apps Script.
3. Dán mã tạo biểu mẫu và dữ liệu câu hỏi.
4. Chạy hàm `createQuizForm()` và cấp quyền cần thiết.
5. Lấy liên kết chỉnh sửa và liên kết làm bài.

Biểu mẫu được thiết lập ở chế độ Quiz, mỗi câu mặc định 1 điểm, bắt buộc trả lời và có thể tự chấm theo đáp án được cung cấp.

## Cấu trúc repository

```text
google-form-apps-script/
├── README.md
├── LICENSE
├── .gitignore
├── docs/
│   ├── huong-dan-chuan-hoa.pdf
│   └── tai-lieu-goc.pdf
├── src/
│   └── Code.gs
├── examples/
│   └── questions.example.js
└── prompts/
    ├── prompt-chuyen-tai-lieu-sang-cau-hoi.md
    └── prompt-kiem-tra-du-lieu.md
```

## Yêu cầu

- Máy tính hoặc laptop có trình duyệt web.
- Tài khoản Google có quyền sử dụng Google Forms và Google Apps Script.
- Tài liệu câu hỏi ở định dạng PDF, DOCX hoặc DOC; tài liệu scan cần được OCR trước khi chuyển đổi.
- Danh sách câu hỏi đã được rà soát nội dung và đáp án.

Mở Google Apps Script tại: <https://script.google.com/>

## Quy trình thực hiện

### Bước 1. Chuẩn bị tài liệu

Tài liệu nguồn có thể là PDF, DOCX hoặc DOC. Nếu là ảnh chụp hoặc bản scan:

1. Dùng công cụ OCR hoặc AI để trích xuất văn bản.
2. Đối chiếu lại từng câu với tài liệu gốc.
3. Kiểm tra đủ phương án A, B, C, D và đáp án đúng.
4. Không sử dụng dữ liệu do AI tạo ra nếu chưa kiểm chứng.

Prompt mẫu nằm tại [`prompts/prompt-chuyen-tai-lieu-sang-cau-hoi.md`](prompts/prompt-chuyen-tai-lieu-sang-cau-hoi.md).

### Bước 2. Chuẩn hóa danh sách câu hỏi

Dữ liệu phải có dạng:

```javascript
const questions = [
  {
    text: "Câu 1. Nội dung câu hỏi?",
    options: [
      "A. Phương án A",
      "B. Phương án B",
      "C. Phương án C",
      "D. Phương án D"
    ],
    correct: "B"
  }
];
```

Quy ước:

- `text`: nội dung câu hỏi; không ghép đáp án vào nội dung.
- `options`: mảng gồm đúng 4 phương án, theo thứ tự A, B, C, D.
- `correct`: chỉ nhận một trong bốn ký tự `A`, `B`, `C`, `D`.
- Dùng dấu nháy kép cho chuỗi để dễ trao đổi và kiểm tra.
- Nếu câu hỏi hoặc đáp án không rõ, cần xác minh trước; không tự đoán.

Có thể tham khảo [`examples/questions.example.js`](examples/questions.example.js).

### Bước 3. Tạo dự án Apps Script

1. Truy cập <https://script.google.com/>.
2. Chọn **Dự án mới**.
3. Mở tệp `Code.gs`, xóa đoạn `myFunction()` mặc định.
4. Sao chép nội dung [`src/Code.gs`](src/Code.gs) vào trình soạn thảo.

### Bước 4. Thêm dữ liệu câu hỏi

Trong `Code.gs`, tìm dòng:

```javascript
// DÁN MẢNG QUESTIONS VÀO ĐÂY
```

Dán toàn bộ khai báo `const questions = [...]` ngay bên dưới dòng đó. Chỉ giữ một khai báo `questions` trong dự án.

### Bước 5. Tùy chỉnh cấu hình

Sửa các giá trị trong phần `CONFIG` ở đầu tệp:

- `title`: tiêu đề biểu mẫu.
- `description`: mô tả biểu mẫu.
- `pointsPerQuestion`: điểm mỗi câu.
- `collectEmail`: có thu thập email hay không.
- `shuffleQuestions`: có xáo trộn thứ tự câu hỏi hay không.
- `confirmationMessage`: thông báo sau khi nộp bài.

### Bước 6. Lưu và chạy

1. Nhấn **Ctrl + S** để lưu.
2. Chọn hàm `createQuizForm` trong danh sách hàm.
3. Nhấn **Chạy**.
4. Ở lần chạy đầu, Google có thể yêu cầu cấp quyền. Chỉ tiếp tục nếu bạn hiểu và tin tưởng mã nguồn đang chạy.
5. Sau khi hoàn tất, mở **Nhật ký thực thi** (Execution log) để lấy liên kết chỉnh sửa và liên kết làm bài.

Mã nguồn ghi hai liên kết vào nhật ký:
- **Link chỉnh sửa**: dành cho chủ sở hữu/quản trị biểu mẫu.
- **Link làm bài**: gửi cho người tham gia.

### Bước 7. Kiểm tra biểu mẫu

Trước khi chia sẻ:

- Mở liên kết làm bài và thử trả lời.
- Kiểm tra số lượng câu hỏi, nội dung, phương án và đáp án đúng.
- Nộp thử để kiểm tra điểm số.
- Kiểm tra cài đặt thu thập email, quyền truy cập và khả năng xem kết quả.

## Tùy chỉnh biểu mẫu

Các thiết lập nằm trong `CONFIG` của `src/Code.gs`. Một số tùy chọn phụ thuộc tính năng Google Forms hiện hành và chính sách tài khoản/trường học. Nếu một phương thức bị Google thay đổi hoặc không khả dụng với tài khoản, hãy kiểm tra thông báo lỗi trong Apps Script và tài liệu chính thức.

**Lưu ý:** Mỗi lần chạy `createQuizForm()` sẽ tạo một Google Form mới. Không chạy lại chỉ để xem kết quả, vì có thể tạo thêm biểu mẫu trùng lặp. Sau khi tạo thành công, chỉnh sửa nội dung trực tiếp trong Google Forms.

## Kiểm tra dữ liệu câu hỏi

Prompt kiểm tra dữ liệu có tại [`prompts/prompt-kiem-tra-du-lieu.md`](prompts/prompt-kiem-tra-du-lieu.md).

Các lỗi thường gặp:

| Hiện tượng | Nguyên nhân có thể | Cách xử lý |
|---|---|---|
| `questions is not defined` | Chưa dán mảng câu hỏi hoặc sai tên biến | Khai báo `const questions = [...]` đúng vị trí |
| Lỗi cú pháp | Thiếu dấu phẩy, ngoặc hoặc dấu nháy | Kiểm tra lại JavaScript |
| Câu hỏi thiếu phương án | Dữ liệu trích xuất không đủ | Đối chiếu tài liệu gốc và bổ sung |
| Chấm sai đáp án | Trường `correct` sai hoặc AI nhận diện nhầm | Kiểm chứng đáp án trước khi chạy |
| Tạo nhiều biểu mẫu | Chạy hàm nhiều lần | Dùng liên kết của lần chạy mong muốn; tránh chạy lại không cần thiết |

## Lưu ý bảo mật và vận hành

- Không đưa dữ liệu cá nhân, thông tin nhạy cảm hoặc đề thi chưa được phép công bố lên công cụ AI bên ngoài.
- Không cấp quyền cho mã Apps Script không rõ nguồn gốc.
- Mã trong repository tạo biểu mẫu trong tài khoản Google đang chạy script; người chạy cần xem xét quyền được yêu cầu.
- Không công khai liên kết chỉnh sửa. Chỉ chia sẻ liên kết làm bài cho người tham gia.
- Đáp án do AI trích xuất phải được con người kiểm tra. Sai dữ liệu đầu vào sẽ dẫn đến chấm điểm sai.
- Repository này cung cấp mã mẫu và hướng dẫn; không bảo đảm mọi tùy chọn luôn tương thích với thay đổi trong Google Forms/Apps Script.

## Tài liệu

- [Hướng dẫn đã chuẩn hóa (PDF)](docs/huong-dan-chuan-hoa.pdf)
- [Tài liệu PDF gốc](docs/tai-lieu-goc.pdf)
- [Mã Google Apps Script](src/Code.gs)
- [Dữ liệu câu hỏi mẫu](examples/questions.example.js)

Tài liệu nền tảng:
- <https://script.google.com/>
- <https://developers.google.com/apps-script/reference/forms>

## Tác giả và nguồn

Repository được biên soạn lại từ tài liệu PDF do người dùng cung cấp: **“Hướng dẫn tạo Google Form từ Google Apps Script”**. Tài liệu gốc ghi dòng ghi công “Developed by Lâm Tấn Dũng 2026”. Bản repository này chuẩn hóa cấu trúc, cách trình bày và mã mẫu để thuận tiện lưu trữ, tái sử dụng và kiểm tra.

Nội dung trong repository không khẳng định có liên kết chính thức với Google.
