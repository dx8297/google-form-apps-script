# Prompt kiểm tra dữ liệu câu hỏi

Hãy rà soát mảng JavaScript `questions` tôi cung cấp theo các tiêu chí:

1. Có khai báo đúng `const questions = [...]` không?
2. Mỗi phần tử có đủ `text`, `options`, `correct` không?
3. `options` có đúng bốn phương án theo thứ tự A, B, C, D không?
4. `correct` có đúng một ký tự thuộc A/B/C/D không?
5. Có câu hỏi trùng lặp, phương án trùng, nội dung bị cắt hoặc lỗi OCR không?
6. Có đáp án nào không có căn cứ từ tài liệu nguồn không?
7. Có lỗi cú pháp JavaScript như thiếu dấu phẩy, dấu nháy hoặc ngoặc không?

Không tự sửa nội dung kiến thức nếu không có căn cứ. Hãy trả kết quả thành:
- Lỗi nghiêm trọng cần sửa trước khi chạy.
- Điểm cần đối chiếu với tài liệu gốc.
- Mảng JavaScript đã hiệu chỉnh cú pháp (chỉ khi có thể sửa chắc chắn).
