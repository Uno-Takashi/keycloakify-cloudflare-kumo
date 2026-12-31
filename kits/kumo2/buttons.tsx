import { Button as KumoButton, LinkButton as KumoLinkButton } from "@cloudflare/kumo/components/button";
import type { CSSProperties } from "react";
import type {
    ButtonProps,
    ChoiceButtonProps,
    IconButtonProps,
    LinkButtonProps
} from "../../src/login/ui-contract";
import { cx } from "./classes";
import { Icon } from "./Icon";

const variants = {
    primary: "primary",
    default: "secondary",
    danger: "destructive",
    text: "ghost"
} as const;

/** Labels in other languages can be longer than the button: it grows instead of cutting them off. */
const wrapping = "h-auto min-h-10 py-2 wrap-anywhere";

const blockClasses = "w-full justify-center text-center";

/**
 * - A filled button of Kumo shows the focus with a ring in a darker shade of itself, which can hardly be seen. It gets
 *   an outline at a distance.
 * - Kumo writes white on its brand colour; another primary colour can need dark text.
 * - The colour under the gloss is the brand colour itself, not Kumo's lighter one: the gloss covers it.
 */
const filled =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-kumo-brand";

const variantClasses = {
    primary: `${filled} bg-kumo-brand !text-[color:var(--kc-on-brand,#fff)]`,
    default: undefined,
    danger: filled,
    text: "text-kumo-link"
} as const;

/** Kumo's destructive button is red 500, on which white has 3.8:1. This is the same button in red 600. */
const dangerStyle = {
    "--kumo-button-emphasis-ring": "var(--color-red-700)",
    "--kumo-button-emphasis-bg": "color-mix(in oklch, var(--color-red-600), white 15%)",
    "--kumo-button-emphasis-gradient-start": "color-mix(in oklch, var(--color-red-600), white 5%)",
    "--kumo-button-emphasis-gradient-end": "var(--color-red-600)"
} as CSSProperties;

export function Button(props: ButtonProps) {
    const {
        id,
        variant = "default",
        type = "button",
        name,
        value,
        form,
        formNoValidate,
        disabled,
        block = false,
        icon,
        tabIndex,
        autoFocus,
        className,
        data,
        onClick,
        children
    } = props;

    return (
        <KumoButton
            {...data}
            id={id}
            type={type}
            variant={variants[variant]}
            size="lg"
            name={name}
            value={value}
            form={form}
            formNoValidate={formNoValidate}
            disabled={disabled}
            tabIndex={tabIndex}
            autoFocus={autoFocus}
            icon={icon === undefined ? undefined : <Icon name={icon} size={16} />}
            className={cx(wrapping, variantClasses[variant], block && blockClasses, className)}
            style={variant === "danger" ? dangerStyle : undefined}
            aria-label={props["aria-label"]}
            aria-controls={props["aria-controls"]}
            onClick={onClick}
        >
            {children}
        </KumoButton>
    );
}

export function LinkButton(props: LinkButtonProps) {
    const { id, href, variant = "default", block = false, iconNode, tabIndex, children } = props;

    return (
        <KumoLinkButton
            id={id}
            href={href}
            variant={variants[variant]}
            size="lg"
            tabIndex={tabIndex}
            className={cx(wrapping, variantClasses[variant], block && blockClasses)}
        >
            {iconNode}
            {children}
        </KumoLinkButton>
    );
}

export function IconButton(props: IconButtonProps) {
    const { id, icon, tabIndex, onClick } = props;

    return (
        <KumoButton
            id={id}
            type="button"
            variant="ghost"
            shape="square"
            tabIndex={tabIndex}
            icon={<Icon name={icon} size={16} />}
            aria-label={props["aria-label"]}
            aria-pressed={props["aria-pressed"]}
            onClick={onClick}
        />
    );
}

/** Kumo's secondary button, grown to hold two lines. */
export function ChoiceButton(props: ChoiceButtonProps) {
    const { id, type = "submit", name, value, icon, disabled, title, description, onClick } = props;

    return (
        <KumoButton
            id={id}
            type={type}
            variant="secondary"
            size="lg"
            name={name}
            value={value}
            disabled={disabled}
            className="h-auto w-full gap-3 py-3 text-start"
            onClick={onClick}
        >
            {icon !== undefined && <Icon name={icon} size={20} className="text-kumo-subtle" />}
            <span className="flex min-w-0 flex-1 flex-col gap-0.5 wrap-anywhere">
                <span>{title}</span>
                {description !== undefined && (
                    <span className="text-kumo-subtle text-sm font-normal">{description}</span>
                )}
            </span>
            <Icon name="chevronRight" size={16} className="text-kumo-subtle rtl:-scale-x-100" />
        </KumoButton>
    );
}
