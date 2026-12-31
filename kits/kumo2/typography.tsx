import { Link as KumoLink } from "@cloudflare/kumo/components/link";
import { Text as KumoText } from "@cloudflare/kumo/components/text";
import type { CodeBlockProps, HeadingProps, LinkProps, TextProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

/** The title of the page has the size of the one on Cloudflare's login; Kumo's largest heading is 20 px. */
const headingClasses = {
    1: "text-2xl tracking-tight wrap-anywhere",
    2: "wrap-anywhere",
    3: "text-base wrap-anywhere"
} as const;

export function Heading(props: HeadingProps) {
    const { id, level, children } = props;

    return (
        <KumoText id={id} as={`h${level}`} variant="heading" DANGEROUS_className={headingClasses[level]}>
            {children}
        </KumoText>
    );
}

const variants = {
    default: "body",
    info: "body",
    muted: "secondary",
    // Kumo draws a success in the colour of links, and has no variant for a warning; its tokens for both exist.
    success: "body",
    warning: "body",
    error: "error"
} as const;

const toneClasses = {
    // The colour around it: the line under the form is muted as a whole.
    default: "text-inherit",
    info: "text-inherit",
    muted: undefined,
    success: "text-kumo-success",
    warning: "text-kumo-warning",
    error: undefined
} as const;

export function Text(props: TextProps) {
    const {
        id,
        as: tag = "span",
        tone = "default",
        size = "md",
        strong = false,
        live,
        className,
        children
    } = props;

    return (
        <KumoText
            id={id}
            // The type leaves `div` out; the component draws any element.
            as={tag as "p" | "span"}
            variant={variants[tone]}
            size={size === "sm" ? "sm" : "base"}
            bold={strong}
            DANGEROUS_className={cx(toneClasses[tone], tag !== "span" && "wrap-anywhere", className)}
            aria-live={live === true ? "polite" : undefined}
        >
            {children}
        </KumoText>
    );
}

export function Link(props: LinkProps) {
    const { id, href, tabIndex, external = false, onClick, children } = props;

    return (
        <KumoLink
            id={id}
            href={href}
            tabIndex={tabIndex}
            // Kumo makes a link a box, which moves to the next line as a whole; this one breaks like the text.
            className="focus-visible:ring-kumo-brand inline! rounded-sm outline-none focus-visible:ring-2"
            aria-label={props["aria-label"]}
            onClick={onClick}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        >
            {children}
        </KumoLink>
    );
}

/**
 * The frame of Kumo's code block, wrapping its lines: a secret key must be readable on a phone. Kumo's component takes
 * no `id`, which Keycloak's pages need on the text, and the one that follows it highlights source code.
 */
export function CodeBlock(props: CodeBlockProps) {
    const { id, children } = props;

    return (
        <pre
            id={id}
            className="border-kumo-fill bg-kumo-base text-kumo-default min-w-0 rounded-md border p-2.5 font-mono text-sm leading-[20px] wrap-anywhere whitespace-pre-wrap"
        >
            <code>{children}</code>
        </pre>
    );
}
