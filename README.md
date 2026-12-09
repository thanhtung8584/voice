# LTT Voice v2.1 RC1 — bản kỹ thuật chưa nghiệm thu
Kế thừa ZIP v2.0.1. Chỉ còn Ngoc Ngan, Thien Tam, TV12, Bông Cúc. Không kèm trọng số: chưa xác minh giấy phép kho gốc và chưa tải được mô hình. Không có giọng thay thế. Nạp riêng cặp ONNX/JSON đúng giọng qua mục Nạp mô hình để kiểm thử riêng; dữ liệu lưu OPFS. Chỉ sử dụng file có quyền sử dụng. Không phát hành công khai trọng số chưa được cấp phép.

## Chạy thử
Node 22: npm install; npm run lint; node tests/check.cjs; npm run build; npm run preview. GitHub Pages: upload nội dung ZIP vào repo thử nghiệm, Settings > Pages > GitHub Actions. Không ghi đè bản đang hoạt động trước khi nghiệm thu.

## Trạng thái
Đã kiểm thử bảo toàn văn bản và ghép WAV bằng Node. Chưa cài được npm do môi trường không có mạng. Chưa xác minh API PATH_MAP/HF_BASE của bản npm 1.0.5; adapter dựa trên mã nguồn upstream hiện công khai. Chưa chạy build, chưa kiểm thử âm vị thực tế, chưa đo tốc độ. Phát cuốn chiếu là hàng đợi WAV, có thể ngắt giữa đoạn. Chưa có MP3, bộ chuẩn hóa tiếng Việt hoặc kế thừa mã NGHI-TTS. Chưa bảo đảm toàn bộ tài nguyên phonemizer chạy offline; script chỉ xử lý ONNX runtime. Chưa xóa cache cũ trên thiết bị. Không phải bản phát hành production.
