import type { PageShellProps } from "../../src/login/ui-contract";

/**
 * The page around the form, as on dash.cloudflare.com/login: no card, the name of the site and the language menu in
 * the top corners, and a column of 448 px with the form. Kumo has no component for it; the measures are written with
 * Tailwind's utilities and the colours are Kumo's tokens.
 */
export function PageShell(props: PageShellProps) {
    const { settings, brand, toolbar, children } = props;

    return (
        <div data-kc-page="" className="bg-kumo-base text-kumo-default flex min-h-dvh text-base">
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="flex min-h-18.5 items-center justify-between gap-4 px-4 pt-5">
                    <div
                        id="kc-header-wrapper"
                        className="min-w-0 text-lg leading-tight font-semibold wrap-anywhere [&_img]:inline-block [&_img]:max-h-10"
                    >
                        {brand}
                    </div>
                    <div className="flex shrink-0 items-center gap-1 print:hidden">{toolbar}</div>
                </header>
                <main className="mx-auto w-full max-w-md px-4 pt-6 pb-16 sm:px-12 lg:pt-11.5">
                    {children}
                </main>
            </div>
            {settings.layout === "split" && settings.sideImageUrl !== undefined && (
                <div
                    data-kc-side-image=""
                    aria-hidden="true"
                    className="hidden flex-1 bg-cover bg-center lg:block print:hidden"
                    style={{ backgroundImage: `url(${JSON.stringify(settings.sideImageUrl)})` }}
                />
            )}
        </div>
    );
}
