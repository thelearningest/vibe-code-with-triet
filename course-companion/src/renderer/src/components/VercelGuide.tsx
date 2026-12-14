import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { ExternalLink } from './ExternalLink'
import home from '../assets/lesson-visuals/module-4/vercel-guide/home.png'
import addNew from '../assets/lesson-visuals/module-4/vercel-guide/add-new.png'
import github from '../assets/lesson-visuals/module-4/vercel-guide/github.png'
import repo from '../assets/lesson-visuals/module-4/vercel-guide/repo.png'
import project from '../assets/lesson-visuals/module-4/vercel-guide/project.png'
import defaults from '../assets/lesson-visuals/module-4/vercel-guide/defaults.png'
import settings from '../assets/lesson-visuals/module-4/vercel-guide/settings.png'
import deploy from '../assets/lesson-visuals/module-4/vercel-guide/deploy.png'
import previewLink from '../assets/lesson-visuals/module-4/vercel-guide/preview-link.png'
import live from '../assets/lesson-visuals/module-4/vercel-guide/live.png'
import address from '../assets/lesson-visuals/module-4/vercel-guide/address.png'
import './vercel-guide.css'

type Slide = {
  title: string
  image: string
  alt: string
  // Coordinates in the cropped image, scaled against the reference width.
  focus: [x: number, y: number, width: number, height: number, referenceWidth: number]
  variant?: 'signup' | 'menu' | 'import' | 'root' | 'settings' | 'success' | 'published'
  caption: ReactNode
}

const slides: Slide[] = [
  {
    title: 'Đăng ký tài khoản Vercel', image: home,
    alt: 'Nút Sign Up ở góc trên bên phải trang chủ Vercel.',
    focus: [1094, 9, 89, 46, 1200], variant: 'signup',
    caption: <>Đầu tiên, bạn hãy truy cập <ExternalLink href="https://vercel.com/">vercel.com</ExternalLink> và đăng ký tài khoản Vercel bằng tài khoản GitHub mà bạn đã sử dụng ở Module 3.</>
  },
  {
    title: 'Tạo dự án mới trên Vercel', image: addNew,
    alt: 'Nút Add New nằm ở góc trên bên phải. Project là mục đầu tiên bên trái trong menu.',
    focus: [110, 77, 210, 42, 552], variant: 'menu',
    caption: <>Sau khi đăng nhập Vercel, bạn hãy chọn Add New, rồi chọn Project để tạo một dự án mới cho portfolio.<br />Nếu không thấy nút Add New, bạn có thể truy cập trực tiếp <ExternalLink href="https://vercel.com/new">vercel.com/new</ExternalLink>.</>
  },
  {
    title: 'Chọn repository trên GitHub', image: github,
    alt: 'Hàng Portfolio-SMU và nút Import ở bên phải.',
    focus: [16, 128, 660, 73, 690], variant: 'import',
    caption: 'Bây giờ, bạn hãy nhấn chọn repo GitHub mà bạn đã đăng tải code portfolio lên, rồi bấm Import.'
  },
  {
    title: 'Kiểm tra repository và branch', image: repo,
    alt: 'Dòng Importing from GitHub hiển thị thelearningest/Portfolio-SMU và branch main.',
    focus: [52, 94, 588, 73, 690],
    caption: 'Sau khi bấm Import, bạn sẽ thấy màn hình New Project. Trước tiên, hãy kiểm tra tên repo và branch ở đầu trang để chắc chắn Vercel đang lấy đúng phiên bản code bạn muốn đưa lên.'
  },
  {
    title: 'Đặt tên dự án', image: project,
    alt: 'Hai ô Vercel Team và Project Name, với tên dự án ví dụ portfolio-smu-video-demo.',
    focus: [49, 216, 594, 82, 690],
    caption: 'Bạn có thể giữ nguyên lựa chọn mặc định ở Vercel Team. Ở mục Project Name, hãy đổi tên dự án nếu muốn.'
  },
  {
    title: 'Kiểm tra Application Preset', image: defaults,
    alt: 'Vite đã được chọn trong mục Application Preset.',
    focus: [49, 79, 593, 85, 690],
    caption: 'Portfolio của bạn được xây dựng với Vite từ Module 3. Ở mục Application Preset, Vercel đã tự nhận diện Vite, nên bạn có thể giữ nguyên lựa chọn này.'
  },
  {
    title: 'Kiểm tra Root Directory', image: defaults,
    alt: 'Ô Root Directory có giá trị ./ bên cạnh nút Edit.',
    focus: [49, 168, 593, 74, 690], variant: 'root',
    caption: <>Root Directory cho Vercel biết code website nằm ở đâu trong repo. Nếu bạn không đặt dự án trong một thư mục con riêng, hãy giữ nguyên <code>./</code>.</>
  },
  {
    title: 'Kiểm tra Build and Output Settings', image: settings,
    alt: 'Khung Build and Output Settings với ba tuỳ chọn Build Command, Output Directory và Install Command.',
    focus: [50, 20, 591, 296, 690], variant: 'settings',
    caption: 'Mục Build and Output Settings quy định cách chuẩn bị website để đưa lên Internet. Với portfolio dùng Vite trong khóa học, bạn có thể giữ nguyên các cài đặt mặc định.'
  },
  {
    title: 'Kiểm tra Environment Variables', image: deploy,
    alt: 'Mục Environment Variables nằm ngay phía trên nút Deploy.',
    focus: [49, 163, 593, 54, 690],
    caption: 'Environment Variables là nơi thêm các giá trị cấu hình riêng cho website. Với portfolio cơ bản trong khóa học, bạn không cần thêm gì ở mục này.'
  },
  {
    title: 'Đưa portfolio lên mạng', image: deploy,
    alt: 'Nút Deploy ở cuối phần cài đặt dự án.',
    focus: [49, 225, 593, 49, 690],
    caption: 'Sau khi hoàn tất các cài đặt, bạn bấm Deploy. Vercel sẽ lấy code từ GitHub, chuẩn bị website và tạo một đường link để bạn mở xem.'
  },
  {
    title: 'Mở portfolio sau khi deploy', image: previewLink,
    alt: 'Dòng Congratulations! xác nhận deploy thành công. Mũi tên chỉ chỗ bấm trong khung xem trước để mở portfolio.',
    focus: [100, 36, 490, 257, 690], variant: 'success',
    caption: 'Khi Vercel báo triển khai thành công, bạn hãy mở đường link được cung cấp để xem portfolio của mình trên Internet.'
  },
  {
    title: 'Xem đường link portfolio', image: live,
    alt: 'Địa chỉ portfolio-smu-video-demo.vercel.app trên thanh địa chỉ của trình duyệt và trang portfolio đã mở.',
    focus: [117, 2, 303, 41, 690], variant: 'published',
    caption: 'thế là portfolio đã được published rồi, yay'
  }
]

function GuideImage({ slide }: { slide: Slide }) {
  const maskId = useId()
  const { variant, focus: [x, y, w, h, base] } = slide
  const scale = 100 / base
  const vertical = scale * 1380 / 664
  const menuTargets = (
    <>
      <rect x="416" y="29" width="118" height="46" rx="7" />
      <rect x={x} y={y} width={w} height={h} rx="7" />
    </>
  )
  return (
    <div className="vercel-shot" data-variant={variant}>
      <div className="vercel-shot__frame">
        {variant === 'published' && <img src={address} alt="" />}
        <img src={slide.image} alt={slide.alt} />
        {variant === 'menu' ? (
          <svg className="vercel-shot__menu" viewBox="0 0 552 266" aria-hidden="true">
            <defs>
              <mask id={maskId}>
                <rect width="552" height="266" fill="white" />
                {menuTargets}
              </mask>
            </defs>
            <rect width="552" height="266" fill="black" fillOpacity=".52" mask={`url(#${maskId})`} />
            <g stroke="currentColor" strokeWidth="2" fill="none">{menuTargets}</g>
          </svg>
        ) : (
          <div className="vercel-shot__ring" style={{
            left: x * scale + '%', top: y * vertical + '%', width: w * scale + '%', height: h * vertical + '%'
          }} />
        )}
        {(variant === 'signup' || variant === 'success') && (
          <svg className="vercel-shot__arrow" aria-hidden="true" viewBox="0 0 125 90"
            fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 83Q88 84 110 8M86 24L110 8L117 36" />
          </svg>
        )}
      </div>
    </div>
  )
}

export function VercelGuide({ label = 'Hướng dẫn đưa portfolio lên Vercel', onClose }: {
  label?: string
  onClose?: () => void
}) {
  const [index, setIndex] = useState(0)
  const guide = useRef<HTMLElement>(null)
  const zoom = useRef<HTMLDialogElement>(null)
  const pane = useRef<HTMLDivElement>(null)
  const slide = slides[index]!
  const first = Math.max(0, Math.min(index - 2, slides.length - 5))

  useEffect(() => {
    function move(event: KeyboardEvent) {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || event.defaultPrevented ||
        event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || zoom.current?.open) return
      const root = guide.current
      if (!root?.getClientRects().length) return
      if (event.target !== document.body && event.target instanceof Element && !root.contains(event.target)) return
      event.preventDefault()
      const delta = event.key === 'ArrowLeft' ? -1 : 1
      setIndex(current => Math.max(0, Math.min(current + delta, slides.length - 1)))
    }
    document.addEventListener('keydown', move)
    return () => document.removeEventListener('keydown', move)
  }, [])

  function enlarge() {
    const view = pane.current
    if (!view) return
    zoom.current?.showModal()
    const [x, y, width, height, base] = slide.focus
    const anchorX = slide.variant === 'import' ? .95 : slide.variant === 'root' ? .08 : .5
    const anchorY = slide.variant === 'success' ? .8 : .5
    const ratio = view.scrollWidth / base
    view.scrollLeft = (x + width * anchorX) * ratio - view.clientWidth / 2
    view.scrollTop = (y + height * anchorY) * ratio - view.clientHeight / 2
  }

  return (
    <section className="vercel-guide" ref={guide} aria-label={label}>
      <header>
        <div aria-live="polite">
          <small>BƯỚC {index + 1} / {slides.length}</small>
          <h2>{slide.title}</h2>
        </div>
        <button type="button" aria-label="Phóng to ảnh" aria-haspopup="dialog" onClick={enlarge}>
          <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="10" cy="10" r="7" /><path d="M15 15L21 21M7 10H13M10 7V13" />
          </svg>
          <span>Phóng to</span>
        </button>
        {onClose && <button type="button" onClick={onClose}>Đóng</button>}
      </header>
      <div className="vercel-guide__card">
        <GuideImage slide={slide} />
        <div className="vercel-guide__copy">
          <p aria-live="polite">{slide.caption}</p>
          {slide.variant === 'signup' && <ExternalLink href="https://vercel.com/">Mở Vercel</ExternalLink>}
        </div>
      </div>
      <nav aria-label="Chuyển bước">
        <button type="button" aria-label="Ảnh trước" disabled={!index} onClick={() => setIndex(index - 1)}>‹</button>
        {slides.map((item, i) => (
          <button key={item.title} type="button" aria-label={`Bước ${i + 1} — ${item.title}`}
            aria-current={i === index ? 'step' : undefined} data-far={i < first || i >= first + 5 || undefined}
            onClick={() => setIndex(i)}>{i + 1}</button>
        ))}
        <button type="button" aria-label="Ảnh sau" disabled={index === slides.length - 1} onClick={() => setIndex(index + 1)}>›</button>
      </nav>
      <dialog ref={zoom} className="vercel-guide__zoom" aria-label={slide.title}>
        <header>
          <strong>{slide.title}</strong>
          <button type="button" onClick={() => zoom.current?.close()}>Đóng</button>
        </header>
        <div ref={pane}><GuideImage slide={slide} /></div>
      </dialog>
    </section>
  )
}
