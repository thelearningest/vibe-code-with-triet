import type { SceneId } from '../../../../../../shared/contracts'
import type { RegistrySceneContent } from '../../module-contracts'

const instructionalScenes = {
  'module-4-hosting-intro': {
    lessonId: 'module-4', checkpointId: 'm4-release-validation', step: 1, totalSteps: 5,
    lessonLabel: 'MODULE 4 · HOSTING', mission: 'Để người khác xem được portfolio',
    objective: 'Hiểu vì sao website cần một nơi trên Internet', panelLabel: 'HOSTING LÀ GÌ?',
    panelStatus: 'TỪ MÁY CỦA BẠN RA INTERNET', tone: 'neutral',
    request: 'Website cần một nơi để người khác truy cập, kể cả khi bạn tắt máy.',
    evidence: [],
    dialogue: 'Bạn đã làm xong portfolio và mở được nó trên máy. Bây giờ, bạn muốn gửi cho một người bạn xem. Buồn một nỗi là với tình trạng hiện tại thì không thể nào gửi được, bởi vì portfolio của bạn chỉ đang trỏ đến localhost, IP mà chỉ có máy tính hiện tại của bạn kết nối được. \n\nBạn cần đặt website ở một nơi có thể truy cập qua Internet. Nói cách khác, bạn cần host portfolio của bạn trên một địa chỉ online mà ai cũng truy cập được..\n\nKhi website đã được đưa lên đó, người khác có thể mở bằng đường link, kể cả khi bạn đã tắt máy. Trong khóa học này, chúng ta sẽ dùng Vercel để làm việc đó.',
    highlightTerms: ['localhost', 'hosting', 'Vercel'],
    choices: [{ label: 'Máy tính, GitHub và Vercel làm gì?', next: 'module-4-vercel-benefits', primary: true }]
  },
  'module-4-vercel-benefits': {
    lessonId: 'module-4', checkpointId: 'm4-release-validation', step: 1, totalSteps: 5,
    lessonLabel: 'MODULE 4 · PHÁT HÀNH PORTFOLIO', mission: "Vercel giúp bạn làm gì?",
    objective: "Vercel giúp bạn làm gì?", panelLabel: 'CÙNG THỰC HÀNH',
    panelStatus: 'TỪ CODE ĐẾN WEBSITE', tone: 'neutral',
    request: "Vercel giúp bạn làm gì?", evidence: [],
    dialogue: 'Hãy xem hướng dẫn từng bước để biết cách đưa portfolio lên Vercel.',
    choices: [{ label: 'Tiếp tục', next: 'module-4-after-video', primary: true }]
  },
  'module-4-after-video': {
    lessonId: 'module-4', checkpointId: 'm4-release-validation', step: 1, totalSteps: 5,
    lessonLabel: 'MODULE 4 · PHÁT HÀNH PORTFOLIO', mission: "Mở portfolio vừa đưa lên mạng",
    objective: "Mở portfolio vừa đưa lên mạng", panelLabel: 'CÙNG THỰC HÀNH',
    panelStatus: 'CẬP NHẬT PORTFOLIO', tone: 'neutral',
    request: "Mở portfolio vừa đưa lên mạng", evidence: [],
    dialogue: "Khi thực hành đưa portfolio lên Vercel, bạn hãy mở đường link mà Vercel cung cấp.\n\n Sau đó, hãy xem nội dung đã hiện đúng ý bạn chưa, ảnh có tải được không, v.v. Thử cả trên máy tính và điện thoại.\n\n Nếu website chưa mở được hoặc còn lỗi, bạn hãy nhờ agent tìm nguyên nhân và sửa nó. Thường là quá trình này khá đơn giản nên cũng sẽ không có lỗi gì nghiêm trọng xảy ra.",
    choices: [{ label: 'Tiếp tục', next: 'module-4-slow-loading', primary: true }]
  },
  'module-4-slow-loading': {
    lessonId: 'module-4', checkpointId: 'm4-release-validation', step: 1, totalSteps: 5,
    lessonLabel: 'MODULE 4 · PHÁT HÀNH PORTFOLIO', mission: "Nếu portfolio tải chậm",
    objective: "Nếu portfolio tải chậm", panelLabel: 'CÙNG THỰC HÀNH',
    panelStatus: 'CẬP NHẬT PORTFOLIO', tone: 'neutral',
    request: "Nếu portfolio tải chậm", evidence: [],
    dialogue: "Nếu bạn thấy portfolio tải quá chậm, một nguyên nhân có thể là do bạn đang sử dụng những file ảnh, video, hoặc thành phần 3D quá nặng. Bạn hãy thử gửi prompt này cho agents:\n\nPortfolio của tôi tải chậm khi mở bằng link Vercel. Hãy tìm nguyên nhân và kiểm tra những ảnh, video, file 3D nặng nhất. Giải thích bằng ngôn ngữ dễ hiểu, rồi đề xuất cách giúp trang tải nhanh hơn mà hình ảnh vẫn rõ. Chờ tôi đồng ý rồi mới sửa. Nếu có video dài, hãy đề xuất tôi tự đăng lên YouTube hoặc Vimeo, rồi đưa video vào portfolio và tắt chế độ tự động phát.\n\nSau đó hãy thử lại một lần nữa và nếu thấy ổn rồi thì push thay đổi lên main.",
    highlightTerms: ["Portfolio của tôi tải chậm khi mở bằng link Vercel. Hãy tìm nguyên nhân và kiểm tra những ảnh, video, file 3D nặng nhất. Giải thích bằng ngôn ngữ dễ hiểu, rồi đề xuất cách giúp trang tải nhanh hơn mà hình ảnh vẫn rõ. Chờ tôi đồng ý rồi mới sửa. Nếu có video dài, hãy đề xuất tôi tự đăng lên YouTube hoặc Vimeo, rồi đưa video vào portfolio và tắt chế độ tự động phát."],
    choices: [{ label: 'Tiếp tục', next: 'module-4-vercel-preview', primary: true }]
  },
  'module-4-vercel-preview': {
    lessonId: 'module-4', checkpointId: 'm4-preview-deployment', step: 3, totalSteps: 5,
    lessonLabel: 'MODULE 4 · PHÁT HÀNH PORTFOLIO', mission: "Chọn một thay đổi nhỏ",
    objective: "Chọn một thay đổi nhỏ", panelLabel: 'CÙNG THỰC HÀNH',
    panelStatus: 'CẬP NHẬT PORTFOLIO', tone: 'neutral',
    request: "Chọn một thay đổi nhỏ", evidence: [],
    dialogue: "Sau khi phát hành portfolio trong Practice, bạn sẽ có một website để gửi cho người khác xem. Nếu bạn muốn dùng tên miền riêng thay cho địa chỉ có đuôi .vercel.app thì bạn có thể mua ngay trong Vercel.\n\nSau này nếu bạn muốn thay đổi bất kỳ chi tiết gì, bạn có thể sửa và kiểm tra trước ở môi trường local. Sau đó, nếu thấy ưng ý rồi thì hãy commit và push lên branch main. Nếu main là branch Vercel đang dùng để phát hành website, Vercel sẽ tự động cập nhật thay đổi của bạn sau khi triển khai thành công.",
    choices: [{ label: 'Tiếp tục', next: 'module-4-sites-alternative', primary: true }]
  },
  'module-4-sites-alternative': {
    lessonId: 'module-4', checkpointId: 'm4-preview-deployment', step: 3, totalSteps: 5,
    lessonLabel: 'MODULE 4 · PHÁT HÀNH PORTFOLIO', mission: 'Một cách khác: Sites',
    objective: 'Một cách khác: Sites', panelLabel: 'CÙNG THỰC HÀNH',
    panelStatus: 'ChatGPT sites', tone: 'neutral',
    request: 'Một cách khác: Sites', evidence: [],
    dialogue: "Ngoài ra, có một cách khác nữa để đăng portfolio của bạn lên mạng cho người khác xem, đó là dùng tính năng Sites của ChatGPT.\n\nNgay sau khi hoàn thành portfolio, bạn chỉ cần bảo agent là \"Đưa portfolio của tôi lên mạng, dùng @site\".\n\nSau khi nó đưa lên mạng rồi thì chuyển quyền riêng tư thành chia sẻ với mọi người là được. Mình thấy lúc mới ra thì Sites cũng hơi chập chờn, lúc được lúc không, không biết bây giờ thì sao.\n\nCơ mà dùng nó để thử nghiệm thì vẫn tốt, không chỉ với portfolio mà với sản phẩm web nào sau này của bạn cũng thế. Chỉ cần làm xong first draft thôi là bạn đã có thể gửi cho người khác để nhận xét luôn rồi.",
    highlightTerms: ['Đưa portfolio của tôi lên mạng, dùng @site'],
    choices: [{ label: 'Chuyển sang trang thực hành', next: 'module-4-portfolio-practice', primary: true, preservePrimaryLabel: true }]
  },
  'module-4-portfolio-practice': {
    lessonId: 'module-4', checkpointId: 'm4-portfolio-release', step: 5, totalSteps: 5,
    lessonLabel: 'MODULE 4 · THỰC HÀNH', mission: 'Thực hành phát hành portfolio',
    objective: 'Có portfolio trên mạng để chia sẻ', panelLabel: 'CÙNG THỰC HÀNH',
    panelStatus: 'SẴN SÀNG THỰC HÀNH', tone: 'neutral',
    request: 'Dùng portfolio và tài khoản của bạn để thực hành cùng Codex.', evidence: [],
    dialogue: "Bây giờ, hãy chuyển sang Vercel để thực hành publish portfolio của bạn.\n\nNếu bạn muốn dùng cách khác, ví dụ Sites, bạn cứ làm theo cách của mình. Sau đó, dán link cuối cùng vào ô \"Dán link đã publish\" ở bước 3 là được.",
    choices: [{ label: 'Tiếp tục', next: 'module-4-complete', primary: true }]
  },
  'module-4-complete': {
    lessonId: 'module-4', checkpointId: 'm4-complete', step: 5, totalSteps: 5,
    lessonLabel: 'MODULE 4 · HOÀN THÀNH', mission: 'Tốt nghiệp bằng bằng chứng hiện tại',
    objective: 'Có portfolio trên mạng để chia sẻ', panelLabel: 'TRẠNG THÁI',
    panelStatus: 'ĐÃ HOÀN THÀNH', tone: 'neutral',
    request: 'Kết quả thực hành Module 4 đã được kiểm tra và lưu.',
    evidence: [], dialogue: 'Bạn đã có portfolio trên mạng để chia sẻ. Triết đã kiểm tra bài thực hành và ứng dụng đã lưu kết quả Module 4.', choices: []
  }
} as const satisfies Partial<Record<SceneId, RegistrySceneContent>>

export const moduleFourScenes = {
  ...instructionalScenes
} satisfies Partial<Record<SceneId, RegistrySceneContent>>
