import {renderToPipeableStream} from "react-dom/server"
import {StaticRouter} from "react-router-dom"
import {Site} from "./App"
import chapters from "./pages/chapters"
import {chapterMeta, headOf, PageMeta} from "./libs/seo"
import {BASE_PATH, Lang} from "./libs/url"

// scripts/prerender.mjs가 Node에서 부른다. 모든 페이지의 머리글과 본문을 언어마다 준다.

const metasOf = (lang: Lang): PageMeta[] => [
    chapterMeta(lang),
    ...chapters.filter((c) => c.contents).map((c) => chapterMeta(lang, c)),
]

type Options = Parameters<typeof renderToPipeableStream>[1]

export const pages = (["en", "ko"] as const).flatMap((lang) => metasOf(lang).map((meta) => {
    const head = headOf(meta)
    return {...head, render: (options: Options) => renderToPipeableStream(
        <StaticRouter basename={BASE_PATH} location={new URL(head.url).pathname}><Site/></StaticRouter>, options)}
}))
