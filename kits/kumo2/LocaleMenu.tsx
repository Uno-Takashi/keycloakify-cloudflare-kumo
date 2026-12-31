import { Button } from "@cloudflare/kumo/components/button";
import { DropdownMenu } from "@cloudflare/kumo/components/dropdown";
import { CaretDownIcon } from "@phosphor-icons/react";
import { useRef } from "react";
import type { LocaleMenuProps } from "../../src/login/ui-contract";
import { Icon } from "./Icon";

/**
 * Kumo's dropdown menu, opened by the ghost button with a globe that Cloudflare's own login page has in this corner.
 *
 * Kumo appends the open menu to `<body>`, outside of every landmark of the page. Here it stays inside the header.
 * It is not modal: the page behind it can be scrolled and clicked, which closes it.
 */
export function LocaleMenu(props: LocaleMenuProps) {
    const { label, current, languages } = props;

    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <div ref={containerRef} className="relative">
            <DropdownMenu modal={false}>
                <DropdownMenu.Trigger
                    render={
                        <Button
                            id="kc-current-locale-link"
                            type="button"
                            variant="ghost"
                            icon={<Icon name="globe" size={16} />}
                            aria-label={`${label}: ${current.label}`}
                        />
                    }
                >
                    {current.label}
                    <CaretDownIcon aria-hidden size={12} />
                </DropdownMenu.Trigger>
                <DropdownMenu.Content container={containerRef} aria-label={label}>
                    {languages.map(({ languageTag, label: languageLabel, href }, index) => (
                        <DropdownMenu.LinkItem
                            key={languageTag}
                            id={`language-${index + 1}`}
                            href={href}
                            lang={languageTag}
                            aria-current={languageTag === current.languageTag ? "true" : undefined}
                        >
                            {languageLabel}
                            {languageTag === current.languageTag && <Icon name="check" className="ms-auto" />}
                        </DropdownMenu.LinkItem>
                    ))}
                </DropdownMenu.Content>
            </DropdownMenu>
        </div>
    );
}
