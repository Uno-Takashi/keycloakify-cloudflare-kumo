import type { CardProps, DividerProps, Gap, StackProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

/** No card is drawn: Cloudflare's login stands on the page itself. */
export function Card(props: CardProps) {
    const { children, footer } = props;

    return (
        <div>
            {children}
            {footer !== undefined && footer !== null && (
                <footer className="text-kumo-subtle mt-6 text-center [&_a]:font-medium">{footer}</footer>
            )}
        </div>
    );
}

export function Divider(props: DividerProps) {
    const { children } = props;

    if (children === undefined || children === null) {
        return <hr className="bg-kumo-line h-px border-0" />;
    }

    return (
        <div className="text-kumo-subtle before:bg-kumo-line after:bg-kumo-line my-2 flex items-center gap-3 text-xs uppercase before:h-px before:flex-1 after:h-px after:flex-1">
            <span className="text-center">{children}</span>
        </div>
    );
}

const gapClasses: Record<Gap, string> = {
    none: "gap-0",
    xs: "gap-1",
    sm: "gap-2",
    md: "gap-4",
    lg: "gap-6"
};

const alignClasses = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
    stretch: "items-stretch",
    baseline: "items-baseline"
} as const;

const justifyClasses = {
    start: "justify-start",
    center: "justify-center",
    end: "justify-end",
    between: "justify-between"
} as const;

export function Stack(props: StackProps) {
    const {
        id,
        as: StackTag = "div",
        direction = "column",
        gap = "md",
        align,
        justify,
        wrap = false,
        className,
        children
    } = props;

    return (
        <StackTag
            id={id}
            className={cx(
                "flex min-w-0",
                direction === "column" ? "flex-col" : "flex-row",
                gapClasses[gap],
                align !== undefined && alignClasses[align],
                justify !== undefined && justifyClasses[justify],
                wrap && "flex-wrap",
                // The title of the page is centred, with what stands below it.
                "has-[>h1]:items-center has-[>h1]:text-center",
                className
            )}
        >
            {children}
        </StackTag>
    );
}
