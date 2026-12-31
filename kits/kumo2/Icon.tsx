import {
    ArrowCounterClockwiseIcon,
    ArrowSquareOutIcon,
    BuildingsIcon,
    CaretRightIcon,
    CheckIcon,
    CopyIcon,
    DeviceMobileIcon,
    DownloadSimpleIcon,
    EnvelopeSimpleIcon,
    EyeIcon,
    EyeSlashIcon,
    GlobeIcon,
    KeyIcon,
    LaptopIcon,
    LockIcon,
    MoonIcon,
    PrinterIcon,
    ShieldCheckIcon,
    SunIcon,
    UserIcon,
    XIcon
} from "@phosphor-icons/react";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import type { IconName, IconProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

const icons: Record<IconName, PhosphorIcon> = {
    check: CheckIcon,
    chevronRight: CaretRightIcon,
    close: XIcon,
    copy: CopyIcon,
    device: LaptopIcon,
    download: DownloadSimpleIcon,
    external: ArrowSquareOutIcon,
    eye: EyeIcon,
    eyeOff: EyeSlashIcon,
    globe: GlobeIcon,
    key: KeyIcon,
    lock: LockIcon,
    mail: EnvelopeSimpleIcon,
    moon: MoonIcon,
    organization: BuildingsIcon,
    phone: DeviceMobileIcon,
    print: PrinterIcon,
    restart: ArrowCounterClockwiseIcon,
    shield: ShieldCheckIcon,
    sun: SunIcon,
    user: UserIcon
};

/**
 * Phosphor, the icons Kumo is drawn with. They are decoration: the text or the accessible name beside them carries
 * the meaning.
 *
 * Tailwind's reset makes every `svg` a block; an icon stands in a line of text.
 */
export function Icon(props: IconProps & { className?: string }) {
    const { name, size, className } = props;

    const NamedIcon = icons[name];

    return (
        <NamedIcon
            aria-hidden
            size={size ?? "1em"}
            className={cx("inline-block shrink-0 align-[-0.125em]", className)}
        />
    );
}
