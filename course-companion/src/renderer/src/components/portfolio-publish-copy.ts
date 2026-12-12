import type { PublishedPortfolioCheckResult } from '../../../../shared/contracts'

type Checked = Extract<PublishedPortfolioCheckResult, { status: 'checked' }>

// Module 4 practice page. Step titles and the step 1, 2 and 4 captions are the approved Practice copy;
// the rest was approved with the single-practice-page prototype on 6 December 2026.
export const publishStepTitles = ['Đưa lên Vercel', 'Kiểm tra website', 'Dán link đã publish', 'Nộp bài'] as const

export const publishStepText = [
  'Đầu tiên, hãy kiểm tra lại một lần nữa xem phiên bản hiện tại đã ổn áp để đăng lên mạng chưa. Nếu rồi thì bắt đầu đăng tải lên Vercel theo quy trình đã học.',
  'Sau đó, hãy mở lại đường link của Vercel để kiểm tra portfolio. Để chắc ăn, bạn có thể mở cửa sổ ẩn danh để trình duyệt không chứa cache hay bất kỳ thông tin đăng nhập nào của bạn. Bằng cách này, bạn có thể kiểm tra portfolio một cách công tâm hơn. Nhớ kiểm tra trên cả máy tính và điện thoại nhé.',
  'Dán link đã publish vào ô bên dưới rồi bấm Kiểm tra link. App sẽ xem người khác có mở được link mà không cần đăng nhập không.',
  'Nộp bài để Triết duyệt, và sau đó bạn đã hoàn thành khoá học!'
] as const

export const publishApprovalText = 'Tôi đã mở đường link đã publish, kiểm tra trên máy tính và điện thoại, và chấp nhận portfolio hiện tại.'
export const publishInvalidLinkMessage = 'Link cần bắt đầu bằng https://. Link localhost chỉ mở được trên máy của bạn, nên người khác không xem được.'
export const publishCheckErrorMessage = 'Ứng dụng chưa kiểm tra được link. Hãy mở link trong cửa sổ ẩn danh. Nếu chỉ mình bạn xem được portfolio, hãy chuyển portfolio sang chế độ công khai. Nếu bạn vẫn xem được portfolio mà không cần đăng nhập, có thể ứng dụng đã hết thời gian kiểm tra. Hãy thoát hẳn Course Companion, mở lại rồi bấm “Kiểm tra link”.'
export const publishSubmitErrorMessage = 'Chưa nộp được bài. Hãy thử lại.'
export const publishRecheckFailedMessage = 'Khi nộp bài, app kiểm tra lại link và chưa mở được link. Hãy xem lại bước 3.'

export function publishCheckLines(result: Checked): Array<{ id: 'public'; label: string; result: 'pass' | 'fail'; detail?: string }> {
  const access = result.publicAccess
  return [
    {
      id: 'public', label: 'Ai cũng mở được link',
      ...(access.status === 'passed' ? { result: 'pass' as const } : {
        result: 'fail' as const,
        detail: access.reason === 'needs-login'
          ? 'Link này đòi đăng nhập, nên người khác chưa xem được. Nếu bạn dùng Vercel, có thể bạn đã sao chép link bản xem trước. Hãy mở project trên Vercel, sao chép link ở mục Domains rồi kiểm tra lại.'
          : 'Chưa mở được link này. Hãy kiểm tra lại link và mạng của bạn, rồi thử lại sau ít phút.'
      })
    }
  ]
}
