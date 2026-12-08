# Trạng thái danh-runbook

Cập nhật: 2026-12-08. File này ghi những gì đã chốt, đang treo và kết quả thực địa của runbook. Sửa trực tiếp khi có thay đổi.

## Đã chốt

| Việc | Quyết định | Ngày |
|---|---|---|
| Trọng tâm | Mọi tối ưu workflow lấy sdlc làm trung tâm; runbook không sửa plugin sdlc | 29/11 |
| danh-method | danh-runbook kế thừa và thay thế; danh-method đã gỡ (repo GitHub đang private và archive) | 29/11 |
| Chia sẻ | Chưa chia sẻ cho ai và chưa đưa lên thư viện plugin của BigIn; chờ kết quả thực địa | 29/11 |
| Portal MiVida | Tạm gác toàn bộ; quay lại sau khi ổn định pipeline, tối ưu app trên store và build thêm app | 29/11 |
| Nguồn dữ liệu design | Trạng thái đang research, chưa quyết nguồn trả phí nào (xem `plugins/danh-runbook/skills/design-brief/references/sources.md`) | 29/11 |
| Mobbin Pro | Đã mua gói theo quý để thử nghiệm; chưa phải quyết định chọn nguồn. Đánh giá lại trước hạn gia hạn | 29/11 |
| Connector Mobbin | Owner BigIn đã duyệt; đã kết nối theo tài khoản, dùng được ở app Claude, Cowork và Claude Code. Đã thử tra thật trong Claude Code. Plugin `mobbin@mobbin` cài tạm đã gỡ | 29/11 |

## Đang chờ

| Việc | Chờ gì |
|---|---|
| GPLX hạng A, bản 2.0.8 | Keystore được kích hoạt để test vòng thanh toán cuối, rồi phát hành |
| Áp runbook vào repo đầu tiên | Không cần chờ GPLX 2.0.8 nữa: runbook đã chạy thật ở meeting-translator và nextme-portal. Đề xuất áp `runbook-setup` vào một trong hai repo này trước |
| Kiểm tra trên máy Mac | Khi bắt đầu dùng Mac: đăng nhập cùng tài khoản rồi chạy skill `machine-setup` |
| Hỏi người bảo trì sdlc | Đã tự đọc code sdlc 3.27: `design` chỉ nhận `builtin` hoặc `impeccable`; `spend` luôn là `null` (`scripts/state.py`), sdlc chưa ghi chi phí. Còn hỏi anh Tâm: có kế hoạch ghi `spend` không |
| Nâng sdlc các repo | Đã lên 3.27: meeting-translator, nextme, nextme-portal. Còn lại chạy `/sdlc:upgrade` từng repo |
| Bật auto-update | Mỗi máy: `/plugin` → Marketplaces → `danh` → bật auto-update (repo đã public, không cần credential) |

## Kết quả thực địa

Runbook chỉ được coi là đã kiểm chứng khi có số đo từ dự án thật. Đề xuất điều kiện trước khi chia sẻ (anh sửa nếu cần):

1. `runbook-setup` đã áp vào ít nhất một repo.
2. Ít nhất một màn mới đi trọn hai bước: design change có ảnh được duyệt, rồi ship change trích lại ảnh đó.
3. Có hai scorecard tuần sau khi áp dụng.
4. Trong hai tuần đó, change UI không vượt quá số vòng review của repo và tỉ lệ quay lại build sau review thấp hơn mốc gốc.
5. `machine-setup` đã chạy trên máy Mac.

### Mốc gốc, tuần 23–29/11/2026 (trước khi có runbook)

| Số đo | Giá trị |
|---|---|
| Change đã mở | 29 (MiVida Portal 7, MiVida web 1, mobile-lab-data 4, GPLX hạng A 17) |
| Change có qua review | 20 |
| Quay lại build ít nhất một lần sau review | 16 trên 20 (đếm cũ, gồm cả lượt sửa nit sau khi review đã pass). Đếm lại chỉ lượt gate fail: 15 trên 23, tức 65% |
| Change UI nhiều vòng review nhất | 9 vòng (Chat, Messages, Schedule ở MiVida Portal) |
| Thời gian mở của 7 change MiVida Portal | khoảng 53 giờ cộng lại, tính cả đêm |
| Thời gian mở của 17 change GPLX hạng A | khoảng 8 giờ cộng lại |
| Change có ghi chi phí | 0 trên 29 |

Cách đo lại: skill `sdlc-scorecard`, chạy trên các repo đã làm trong tuần.

### Nhật ký

| Ngày | Repo | Ghi nhận |
|---|---|---|
| 29/11 | (chưa có) | Hook luôn bật đã chạy ở Cowork và ở Claude Code trên Windows; chưa có change nào chạy theo runbook |
| 08/12 | danh-runbook 0.4.0 | Đối chiếu với sdlc 3.27: sửa luật Review cap theo hook và câu hỏi `Review cap` của sdlc (bản nháp trước xung đột), ảnh nằm ở `<work>/ui/` khớp `guards.ui_evidence`, hỗ trợ layout separated, thêm 3 mục audit (UI evidence, design mode, review_rounds 2–3), machine-setup kiểm tra auto-update và version sdlc từng repo |
| 08/12 | meeting-translator, nextme, nextme-portal, mivida, mobile-lab-data | Tuần 30/11–6/12: 67 change (L 9), 61 qua review, 41 quay lại build do gate fail (67%, mốc gốc 65%), 2 change có từ 3 lần trở lên, 0 change ghi chi phí. Runbook được dùng thật (design-tokens, playground, visual-check, rule 2 và 3 được nhắc trong change) dù `runbook-setup` chưa áp chính thức vào repo nào. Đã sửa scorecard (đếm return sai, bỏ sót change nằm trong worktree) và 6 luật rút từ dữ liệu tuần này |
