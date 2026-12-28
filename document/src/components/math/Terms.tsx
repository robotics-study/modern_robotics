import {ReactNode} from "react";
import {InlineMath} from "./Tex";
import {T} from "../../libs/i18n";

interface TermProps {
    math: string;
    en: ReactNode;
    ko: ReactNode;
}

export const Term = ({math, en, ko}: TermProps) => (
    <div className="contents">
        <span className="justify-self-end whitespace-nowrap text-[var(--accent)]"><InlineMath math={math}/></span>
        <span className="text-muted min-w-0"><T en={en} ko={ko}/></span>
    </div>
);

// display 수식 바로 아래에 두는 기호 설명. 다른 장에서 정의한 기호도 다시 적어, 독자가 앞 장으로
// 돌아가지 않고 수식을 읽을 수 있게 한다.
const Terms = ({children}: {children: ReactNode}) => (
    <div className="mx-auto w-fit max-w-full mb-5 px-4 py-2.5 rounded-lg bg-surface border border-border
                    grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-sm leading-relaxed">
        {children}
    </div>
);

export default Terms;
