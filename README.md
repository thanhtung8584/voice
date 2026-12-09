# LTT Voice 2.0 — bản thử nghiệm
Một bộ máy Piper, không backend, không API key. Giao diện tiếng Việt. Kế thừa favicon LTT từ v1.1.1.

## Triển khai
Thay toàn bộ mã nguồn cũ (xóa src cũ, server.ts và package-lock cũ nếu có). GitHub Pages > Source > GitHub Actions. Workflow cài npm, kiểm tra kiểu, test và build. Node 22. Có thể chạy npm install rồi npm run dev tại máy cá nhân.

## Giọng đọc
Dùng @mintplex-labs/piper-tts-web 1.0.5 (MIT), tải mô hình theo voiceId từ catalog thư viện, lưu trên thiết bị theo cơ chế thư viện. Không đóng gói trọng số ONNX/WASM riêng trong ZIP; lần đầu cần mạng. Chưa xác minh các voiceId trong phiên bản thư viện thực tế hoặc giấy phép từng mô hình; kiểm tra trước khi phân phối lại trọng số. Nguồn: https://github.com/Mintplex-Labs/piper-tts-web và https://huggingface.co/rhasspy/piper-voices .

## Giới hạn thực tế
Không đặt trần ký tự hoặc lượt. Chia đoạn 180 code point để xử lý tuần tự trong Worker. WAV chỉ xuất sau khi toàn bộ đoạn hoàn thành. Dừng sẽ hủy phiên hiện tại. Tốc độ được thực hiện bằng thay đổi sample rate WAV (đổi cả cao độ). Bộ nhớ và định dạng WAV 4 GB vẫn là giới hạn vật lý. Chưa có IndexedDB cho âm thanh hoặc chuẩn hóa số tiếng Việt chuyên sâu.

## Kiểm thử
node tests/check.cjs kiểm tra bảo toàn văn bản dài và ghép WAV giả lập. Không thể cài npm trong môi trường tạo gói do DNS; chưa build, chưa chạy giọng thật, chưa xác minh hiệu năng. Không coi đây là bản nghiệm thu.

### v2.0.1 — thử nghiệm sửa lỗi CDN ONNX
Build sao chép runtime từ dependency đã cài và đổi URL CDN trong bundle thành URL cùng origin. Build dừng nếu không tìm thấy tài nguyên hoặc URL cần sửa. Chưa kiểm chứng với npm thực tế; mô hình giọng vẫn tải ngoài. Không xóa repository khi cập nhật.
