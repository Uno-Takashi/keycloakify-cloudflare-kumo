import { Banner } from "@cloudflare/kumo/components/banner";
import { Loader } from "@cloudflare/kumo/components/loader";
import { CheckCircleIcon, InfoIcon, WarningCircleIcon, WarningIcon } from "@phosphor-icons/react";
import type { AlertProps, SpinnerProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

/** Kumo's banner has no variant for success; its neutral one is given Kumo's colours for it. */
const looks = {
    success: {
        variant: "secondary",
        Icon: CheckCircleIcon,
        className: "bg-kumo-success-tint text-kumo-success"
    },
    info: { variant: "default", Icon: InfoIcon, className: undefined },
    warning: { variant: "alert", Icon: WarningIcon, className: undefined },
    error: { variant: "error", Icon: WarningCircleIcon, className: undefined }
} as const;

export function Alert(props: AlertProps) {
    const { id, tone, title, children } = props;

    const { variant, Icon: ToneIcon, className } = looks[tone];

    return (
        <Banner
            id={id}
            role="alert"
            variant={variant}
            className={cx("wrap-anywhere", className)}
            // Centred on the first line of the text.
            icon={<ToneIcon aria-hidden weight="fill" size={16} className="mt-[2.5px]" />}
        >
            {/* The props for a title and a description take plain text only: the same two lines, written out. */}
            {title === undefined ? (
                <div className="min-w-0 flex-1">{children}</div>
            ) : (
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <p className="font-medium">{title}</p>
                    <div className="text-sm">{children}</div>
                </div>
            )}
        </Banner>
    );
}

export function Spinner(props: SpinnerProps) {
    const { label } = props;

    return (
        <div className="text-kumo-subtle flex justify-center">
            <Loader aria-label={label} />
        </div>
    );
}
