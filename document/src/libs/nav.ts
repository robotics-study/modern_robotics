import {MouseEvent, useCallback} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {BASE_PATH, splitLang, withLang} from "./url";

export interface PageLinkProps {
    href: string
    onClick: (e: MouseEvent) => void
}

const chapterPath = (chapter: number | null) => chapter && chapter > 0 ? `/chapter/${chapter}/` : "/"

// 챕터 전환 단일 진입점. 챕터는 /chapter/N 경로로, 한국어는 그 앞에 /ko를 붙여 나타내고, 섹션 딥링크는
// #anchor 해시로 표현한다. 경로 기반이라 빌드 시 챕터별 정적 셸(dist/chapter/N/index.html)을
// 미리 만들 수 있고, 크롤러가 챕터마다 다른 메타를 본다.
// chapter 가 null/0 이면 홈(랜딩). anchor 가 있으면 TOC 가 헤딩에 id 를 부여한 뒤 해당
// 위치로 스크롤하고, 없으면 최상단으로 올린다.
export function useChapterNav() {
    const navigate = useNavigate()
    const location = useLocation()
    const {lang, path} = splitLang(location.pathname)
    const match = path.match(/^\/chapter\/(\d+)/)
    const current = match ? parseInt(match[1]) : 0

    const navigateTo = useCallback((pathname: string, anchor?: string) => {
        navigate({pathname: withLang(lang, pathname), hash: anchor ? `#${anchor}` : ""})
        if (!anchor) window.scrollTo({top: 0, behavior: "instant"})      // 부드럽게 올라가는 동안에는 다음 페이지의 렌더링이 밀린다
    }, [navigate, lang])

    const go = useCallback((chapter: number | null, anchor?: string) => {
        navigateTo(chapterPath(chapter), anchor)
    }, [navigateTo])

    // <a>에 펼쳐 쓰는 속성. 주소가 있어야 크롤러가 따라가고 새 탭으로 열 수 있다. 보통 클릭만 라우터가 처리한다.
    const link = (pathname: string, done?: () => void): PageLinkProps => ({
        href: BASE_PATH + withLang(lang, pathname),
        onClick: (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
            e.preventDefault()
            navigateTo(pathname)
            done?.()
        },
    })
    const toChapter = (chapter: number | null, done?: () => void) => link(chapterPath(chapter), done)

    return {current, go, toChapter}
}
