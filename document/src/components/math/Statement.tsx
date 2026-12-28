import {ReactNode} from "react";
import {useTr} from "../../libs/i18n";

interface BlockProps {
    title?: ReactNode;
    children: ReactNode;
}

const Statement = ({label, title, children}: BlockProps & {label: string}) => (
    <section className="my-6 px-4 py-2 rounded-lg border border-border">
        <div className="mt-1 font-semibold">{label}{title ? <> ({title})</> : null}</div>
        {children}
    </section>
);

export const Definition = (props: BlockProps) => {
    const t = useTr();
    return <Statement label={t("Definition", "정의")} {...props}/>;
};

export const Theorem = (props: BlockProps) => {
    const t = useTr();
    return <Statement label={t("Theorem", "정리")} {...props}/>;
};

export const Example = (props: BlockProps) => {
    const t = useTr();
    return <Statement label={t("Example", "예제")} {...props}/>;
};

// 증명은 접어 두어, 결과만 필요한 독자가 본문을 이어서 읽을 수 있게 한다.
export const Proof = ({title, children}: BlockProps) => {
    const t = useTr();
    return (
        <details className="my-4 px-4 py-2 rounded-lg border border-border bg-surface">
            <summary className="cursor-pointer font-semibold text-sm">
                {t("Proof", "증명")}{title ? <> ({title})</> : null}
            </summary>
            {children}
        </details>
    );
};
