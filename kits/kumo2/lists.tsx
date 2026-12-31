import { LayerCard } from "@cloudflare/kumo/components/layer-card";
import { Table } from "@cloudflare/kumo/components/table";
import type { DescriptionListProps, ItemListProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

/** Kumo's table on its card, as the dashboard shows records, with the terms as the headers of the rows. */
export function DescriptionList(props: DescriptionListProps) {
    const { id, items } = props;

    return (
        <LayerCard>
            <Table
                id={id}
                className="[&_th]:border-b-0 [&_th]:bg-transparent [&_th]:font-medium [&_tr:not(:last-child)]:border-b [&_tr:not(:last-child)]:border-kumo-hairline"
            >
                <Table.Body>
                    {items.map(({ key, term, description, descriptionId }) => (
                        <Table.Row key={key} className="align-top">
                            {/* The type of the component leaves the attribute out; the component passes it on. */}
                            <Table.Head {...{ scope: "row" }}>{term}</Table.Head>
                            <Table.Cell id={descriptionId} className="wrap-anywhere">
                                {description}
                            </Table.Cell>
                        </Table.Row>
                    ))}
                </Table.Body>
            </Table>
        </LayerCard>
    );
}

/** Tailwind's reset removes the markers of every list; a list that is not `plain` gets them back. */
export function ItemList(props: ItemListProps) {
    const { id, ordered = false, plain = false, className, items } = props;

    const ListTag = ordered ? "ol" : "ul";

    return (
        <ListTag
            id={id}
            className={cx(
                "flex flex-col gap-2",
                !plain && "ps-5",
                !plain && (ordered ? "list-decimal" : "list-disc"),
                className
            )}
        >
            {items.map(({ key, id: itemId, content }) => (
                <li key={key} id={itemId}>
                    {content}
                </li>
            ))}
        </ListTag>
    );
}
