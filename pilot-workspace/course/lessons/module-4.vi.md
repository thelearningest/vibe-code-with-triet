# Module 4 — Đăng tải portfolio lên mạng

## Hosting là gì?

Bạn đã làm xong portfolio và mở được nó trên máy. Bây giờ, bạn muốn gửi cho một người bạn xem. Nhưng đường dẫn `localhost` bạn đang dùng chỉ trỏ về máy đang mở nó, nên gửi đường dẫn này chưa giúp người kia xem được portfolio.

Bạn cần đặt website ở một nơi có thể truy cập qua Internet. Dịch vụ cung cấp nơi đó được gọi là **hosting**.

Khi website đã được đưa lên đó, người khác có thể mở bằng đường link, kể cả khi bạn đã tắt máy. Trong khóa học này, chúng ta sẽ dùng Vercel để làm việc đó.

## Máy tính, GitHub và Vercel làm gì?

Trong bài thực hành này, mỗi nơi có một vai trò:

| Nơi | Vai trò trong bài thực hành |
|---|---|
| Máy tính của bạn | Nơi bạn cùng agent xây và sửa portfolio. |
| GitHub | Nơi lưu code và lịch sử thay đổi của dự án trên mạng. |
| Vercel | Lấy code của dự án và đưa website lên để người khác truy cập. |

GitHub lưu code của bạn, còn Vercel giúp người khác mở website.

## Milestone 1 — Hosting, Vercel và bản chuẩn bị phát hành

### Vercel giúp bạn làm gì?

Hãy xem hướng dẫn từng bước để biết cách đưa portfolio lên Vercel.

1. **Đăng ký tài khoản Vercel** — Đầu tiên, bạn hãy truy cập [vercel.com](https://vercel.com/) và đăng ký tài khoản Vercel bằng tài khoản GitHub mà bạn đã sử dụng ở Module 3.
2. **Tạo dự án mới trên Vercel** — Sau khi đăng nhập Vercel, bạn hãy chọn Add New, rồi chọn Project để tạo một dự án mới cho portfolio. Nếu không thấy nút Add New, bạn có thể truy cập trực tiếp [vercel.com/new](https://vercel.com/new).
3. **Chọn repository trên GitHub** — Bây giờ, bạn hãy nhấn chọn repo GitHub mà bạn đã đăng tải code portfolio lên, rồi bấm Import.
4. **Kiểm tra repository và branch** — Sau khi bấm Import, bạn sẽ thấy màn hình New Project. Trước tiên, hãy kiểm tra tên repo và branch ở đầu trang để chắc chắn Vercel đang lấy đúng phiên bản code bạn muốn đưa lên.
5. **Đặt tên dự án** — Bạn có thể giữ nguyên lựa chọn mặc định ở Vercel Team. Ở mục Project Name, hãy đổi tên dự án nếu muốn.
6. **Kiểm tra Application Preset** — Portfolio của bạn được xây dựng với Vite từ Module 3. Ở mục Application Preset, Vercel đã tự nhận diện Vite, nên bạn có thể giữ nguyên lựa chọn này.
7. **Kiểm tra Root Directory** — Root Directory cho Vercel biết code website nằm ở đâu trong repo. Nếu bạn không đặt dự án trong một thư mục con riêng, hãy giữ nguyên `./`.
8. **Kiểm tra Build and Output Settings** — Mục Build and Output Settings quy định cách chuẩn bị website để đưa lên Internet. Với portfolio dùng Vite trong khóa học, bạn có thể giữ nguyên các cài đặt mặc định.
9. **Kiểm tra Environment Variables** — Environment Variables là nơi thêm các giá trị cấu hình riêng cho website. Với portfolio cơ bản trong khóa học, bạn không cần thêm gì ở mục này.
10. **Đưa portfolio lên mạng** — Sau khi hoàn tất các cài đặt, bạn bấm Deploy. Vercel sẽ lấy code từ GitHub, chuẩn bị website và tạo một đường link để bạn mở xem.
11. **Mở portfolio sau khi deploy** — Khi Vercel báo triển khai thành công, bạn hãy mở đường link được cung cấp để xem portfolio của mình trên Internet.
12. **Xem đường link portfolio** — thế là portfolio đã được published rồi, yay

### Mở portfolio vừa đưa lên mạng

Khi thực hành đưa portfolio lên Vercel, bạn hãy mở đường link mà Vercel cung cấp.

 Sau đó, hãy xem nội dung đã hiện đúng ý bạn chưa, ảnh có tải được không, v.v. Thử cả trên máy tính và điện thoại.

 Nếu website chưa mở được hoặc còn lỗi, bạn hãy nhờ agent tìm nguyên nhân và sửa nó. Thường là quá trình này khá đơn giản nên cũng sẽ không có lỗi gì nghiêm trọng xảy ra.

### Nếu portfolio tải chậm

Nếu bạn thấy portfolio tải quá chậm, một nguyên nhân có thể là do bạn đang sử dụng những file ảnh, video, hoặc thành phần 3D quá nặng. Bạn hãy thử gửi prompt này cho agents:

> Portfolio của tôi tải chậm khi mở bằng link Vercel. Hãy tìm nguyên nhân và kiểm tra những ảnh, video, file 3D nặng nhất. Giải thích bằng ngôn ngữ dễ hiểu, rồi đề xuất cách giúp trang tải nhanh hơn mà hình ảnh vẫn rõ. Chờ tôi đồng ý rồi mới sửa. Nếu có video dài, hãy đề xuất tôi tự đăng lên YouTube hoặc Vimeo, rồi đưa video vào portfolio và tắt chế độ tự động phát.

Sau đó hãy thử lại một lần nữa và nếu thấy ổn rồi thì push thay đổi lên main.

## Milestone 3 — Thực hành cập nhật một thay đổi nhỏ

### Chọn một thay đổi nhỏ

Sau khi phát hành portfolio trong Practice, bạn sẽ có một website để gửi cho người khác xem. Nếu bạn muốn dùng tên miền riêng thay cho địa chỉ có đuôi .vercel.app thì bạn có thể mua ngay trong Vercel.

Sau này nếu bạn muốn thay đổi bất kỳ chi tiết gì, bạn có thể sửa và kiểm tra trước ở môi trường local. Sau đó, nếu thấy ưng ý rồi thì hãy commit và push lên branch main. Nếu main là branch Vercel đang dùng để phát hành website, Vercel sẽ tự động cập nhật thay đổi của bạn sau khi triển khai thành công.

### Một cách khác: Sites

Ngoài ra, có một cách khác nữa để đăng portfolio của bạn lên mạng cho người khác xem, đó là dùng tính năng Sites của ChatGPT.

Ngay sau khi hoàn thành portfolio, bạn chỉ cần bảo agent là "Đưa portfolio của tôi lên mạng, dùng @site".

Sau khi nó đưa lên mạng rồi thì chuyển quyền riêng tư thành chia sẻ với mọi người là được. Mình thấy lúc mới ra thì Sites cũng hơi chập chờn, lúc được lúc không, không biết bây giờ thì sao.

Cơ mà dùng nó để thử nghiệm thì vẫn tốt, không chỉ với portfolio mà với sản phẩm web nào sau này của bạn cũng thế. Chỉ cần làm xong first draft thôi là bạn đã có thể gửi cho người khác để nhận xét luôn rồi.

## Thực hành phát hành portfolio

Bây giờ, hãy chuyển sang Vercel để thực hành publish portfolio của bạn.

Nếu bạn muốn dùng cách khác, ví dụ Sites, bạn cứ làm theo cách của mình. Sau đó, dán link cuối cùng vào ô "Dán link đã publish" ở bước 3 là được.

## Trạng thái bản duyệt nội dung

Mục tiêu của Module 4 là có portfolio trên mạng để gửi cho người khác xem. Ứng dụng hiện chưa tự ghi nhận kết quả thực hành này.

## Tài liệu để đối chiếu khi cần

Các bước và hình được đối chiếu ngày 14/09/2026. Giao diện có thể thay đổi; hãy đọc tên mục và kiểm tra dự án thật trước khi làm theo. Ảnh trong bài không chứng minh portfolio của bạn đã triển khai thành công.

- [Vercel: bắt đầu và import từ dashboard](https://vercel.com/docs/getting-started-with-vercel).
- [Vercel: Local, Preview, Production và lần triển khai đầu](https://vercel.com/docs/deployments/environments).
- [Vercel: gói Hobby](https://vercel.com/docs/plans/hobby).
- [Vercel: quyền truy cập và quyền mặc định](https://vercel.com/docs/deployment-protection).
- [Vercel: cài đặt bản dựng](https://vercel.com/docs/builds/configure-a-build).
- [Vercel: nối GitHub và tự triển khai khi push](https://vercel.com/docs/git/vercel-for-github).
- [Vercel: đọc nhật ký lỗi bản dựng](https://vercel.com/docs/deployments/logs).
- [Vercel: khôi phục và Undo Rollback](https://vercel.com/docs/instant-rollback).
- [Vercel: thêm tên miền](https://vercel.com/docs/domains/working-with-domains/add-a-domain).
