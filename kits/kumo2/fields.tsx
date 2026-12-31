import { Input, InputArea, InputGroup, inputVariants } from "@cloudflare/kumo/components/input";
import { Label, labelVariants } from "@cloudflare/kumo/components/label";
import { CaretUpDownIcon, CheckIcon } from "@phosphor-icons/react";
import { createContext, useContext, useId, useState } from "react";
import type {
    ChoiceInputProps,
    FieldProps,
    PasswordInputProps,
    SelectProps,
    TextareaProps,
    TextInputProps
} from "../../src/login/ui-contract";
import { cx } from "./classes";
import { Icon } from "./Icon";

/** The `id` of the label of the surrounding field, for the controls in it. */
const LabelIdContext = createContext<string | undefined>(undefined);

/**
 * What names a control. The label points at it with `for`, which Kumo's controls do not notice: they warn in the
 * console of every visitor about a missing name unless they are told one.
 */
function useNaming(ariaLabel: string | undefined) {
    const labelId = useContext(LabelIdContext);

    return ariaLabel === undefined ? { "aria-labelledby": labelId } : { "aria-label": ariaLabel };
}

/** Text of 16 px on touch screens: Safari on an iPhone zooms into a page when a field has a smaller one. */
const touchSize = "pointer-coarse:text-lg";

/** Kumo writes the value of a disabled field in a grey of 1.4:1. It is often the name of the user, to be read. */
const readable = "disabled:text-kumo-subtle";

const helpClasses = "text-kumo-subtle m-0 text-sm leading-snug wrap-anywhere";

/**
 * Kumo's `Field`, rebuilt with its classes: Kumo's own gives the control, the error and the description ids of its
 * own, and shows the error only as long as it validates the control itself.
 */
export function Field(props: FieldProps) {
    const {
        htmlFor,
        label,
        required = false,
        error,
        errorId,
        helpBefore,
        helpBeforeId,
        helpAfter,
        helpAfterId,
        hidden = false,
        children
    } = props;

    const labelId = useId();

    const hasLabel = label !== undefined;
    const hasError = error !== undefined && error !== null && error !== false;
    // Without a control to point at, the label names the group of controls.
    const isGroup = hasLabel && htmlFor === undefined;

    const labelText = (
        <span id={labelId}>
            {label}
            {required && (
                <span aria-hidden="true" className="text-kumo-subtle">
                    {" *"}
                </span>
            )}
        </span>
    );

    return (
        <div
            role={isGroup ? "group" : undefined}
            aria-labelledby={isGroup ? labelId : undefined}
            className="grid min-w-0 gap-2"
            hidden={hidden}
        >
            {hasLabel &&
                (isGroup ? (
                    <span className={labelVariants()}>{labelText}</span>
                ) : (
                    <Label htmlFor={htmlFor}>{labelText}</Label>
                ))}
            {helpBefore !== undefined && (
                <p id={helpBeforeId} className={helpClasses} aria-live="polite">
                    {helpBefore}
                </p>
            )}
            <LabelIdContext.Provider value={hasLabel ? labelId : undefined}>
                {children}
            </LabelIdContext.Provider>
            {hasError && (
                <p
                    id={errorId}
                    className="text-kumo-danger m-0 text-sm leading-snug wrap-anywhere"
                    aria-live="polite"
                >
                    {error}
                </p>
            )}
            {helpAfter !== undefined && (
                <p id={helpAfterId} className={helpClasses} aria-live="polite">
                    {helpAfter}
                </p>
            )}
        </div>
    );
}

export function TextInput(props: TextInputProps) {
    const { invalid = false, data, type = "text", size, "aria-label": ariaLabel, ...rest } = props;

    const naming = useNaming(ariaLabel);

    return (
        <Input
            {...rest}
            {...data}
            {...naming}
            // Kumo's `size` is one of its heights; the attribute of the same name is a width in letters.
            size="lg"
            style={size === undefined ? undefined : { maxWidth: `calc(${size}ch + 2rem)` }}
            type={type}
            className={cx(
                "w-full",
                touchSize,
                invalid && inputVariants({ size: "lg", variant: "error" }),
                readable
            )}
            aria-invalid={invalid ? true : undefined}
        />
    );
}

/** Kumo's input group: the field and a small button share one frame. */
export function PasswordInput(props: PasswordInputProps) {
    const {
        invalid = false,
        data,
        showLabel,
        hideLabel,
        toggleTabIndex,
        disabled,
        "aria-label": ariaLabel,
        ...rest
    } = props;

    const [isRevealed, setIsRevealed] = useState(false);

    const naming = useNaming(ariaLabel);

    return (
        <InputGroup
            size="lg"
            disabled={disabled}
            className={cx("h-10", invalid && "ring-kumo-danger! focus-within:ring-kumo-danger!")}
        >
            <InputGroup.Input
                {...rest}
                {...data}
                {...naming}
                type={isRevealed ? "text" : "password"}
                className={cx(touchSize, readable)}
                aria-invalid={invalid ? true : undefined}
            />
            <InputGroup.Addon align="end">
                <InputGroup.Button
                    type="button"
                    shape="square"
                    className="me-0.5 size-8"
                    tabIndex={toggleTabIndex}
                    icon={<Icon name={isRevealed ? "eyeOff" : "eye"} size={18} />}
                    aria-label={isRevealed ? hideLabel : showLabel}
                    aria-controls={rest.id}
                    aria-pressed={isRevealed}
                    onClick={() => setIsRevealed(current => !current)}
                />
            </InputGroup.Addon>
        </InputGroup>
    );
}

export function Textarea(props: TextareaProps) {
    const { invalid = false, data, "aria-label": ariaLabel, ...rest } = props;

    const naming = useNaming(ariaLabel);

    return (
        <InputArea
            {...rest}
            {...data}
            {...naming}
            size="lg"
            className={cx(
                "w-full",
                touchSize,
                readable,
                invalid && "ring-kumo-danger! focus:ring-kumo-danger/50"
            )}
            aria-invalid={invalid ? true : undefined}
        />
    );
}

/**
 * A native select in the frame of Kumo's: the browser posts its value, draws the list and handles the keyboard. With
 * `multiple` the browser draws a list box, which needs neither the fixed height nor the arrow.
 */
export function Select(props: SelectProps) {
    const {
        id,
        name,
        options,
        multiple = false,
        value,
        allowEmpty = false,
        disabled,
        invalid = false,
        size,
        data,
        onChange,
        onBlur
    } = props;

    const isList = multiple || (size ?? 1) > 1;

    return (
        <span className="relative block">
            <select
                {...data}
                id={id}
                name={name}
                multiple={multiple}
                value={
                    multiple
                        ? typeof value === "string"
                            ? value === ""
                                ? []
                                : [value]
                            : value
                        : `${value}`
                }
                disabled={disabled}
                size={size}
                className={cx(
                    inputVariants({ size: "lg", variant: invalid ? "error" : "default" }),
                    "w-full disabled:cursor-not-allowed",
                    touchSize,
                    readable,
                    isList ? "h-auto! px-2! py-1.5" : "cursor-pointer appearance-none pe-10!"
                )}
                aria-invalid={invalid ? true : undefined}
                aria-describedby={props["aria-describedby"]}
                onChange={event =>
                    onChange(
                        multiple
                            ? [...event.target.selectedOptions].map(option => option.value)
                            : event.target.value
                    )
                }
                onBlur={onBlur}
            >
                {allowEmpty && !multiple && (
                    // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- the empty choice has no text in Keycloak either
                    <option value="" />
                )}
                {options.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {!isList && (
                <CaretUpDownIcon
                    aria-hidden
                    size={18}
                    className="text-kumo-subtle pointer-events-none absolute inset-y-0 end-3 my-auto"
                />
            )}
        </span>
    );
}

/**
 * A native checkbox or radio with the classes of Kumo's. Kumo's own are a `<span>` with the role and a hidden input
 * beside it, which has the `id`: Keycloak's scripts, and the label, would reach an element nobody sees or focuses.
 */
function ChoiceInput(props: ChoiceInputProps & { type: "checkbox" | "radio" }) {
    const { type, invalid = false, onChange, onBlur, children, ...rest } = props;

    return (
        <label
            className={cx(
                "group flex items-start gap-2 text-base",
                rest.disabled === true ? "cursor-not-allowed" : "cursor-pointer"
            )}
        >
            {/* Centred on the first line of the label. */}
            <span className="relative flex h-[1.5em] shrink-0 items-center">
                <input
                    {...rest}
                    type={type}
                    className={cx(
                        "peer bg-kumo-base ring-kumo-line checked:bg-kumo-contrast checked:ring-kumo-contrast size-4 appearance-none border-0 ring outline-none",
                        "focus-visible:ring-kumo-brand focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-(--color-kumo-base)",
                        "group-hover:not-disabled:not-checked:ring-kumo-subtle cursor-[inherit] disabled:opacity-50 forced-colors:appearance-auto",
                        type === "checkbox" ? "rounded-sm" : "rounded-full",
                        invalid && "ring-kumo-danger"
                    )}
                    aria-invalid={invalid ? true : undefined}
                    onChange={event => onChange?.(event.target.checked)}
                    onBlur={onBlur}
                />
                {type === "checkbox" ? (
                    <CheckIcon
                        aria-hidden
                        weight="bold"
                        size={12}
                        className="text-kumo-inverse pointer-events-none absolute inset-0 m-auto hidden peer-checked:block forced-colors:hidden!"
                    />
                ) : (
                    <span
                        aria-hidden="true"
                        className="bg-kumo-base pointer-events-none absolute inset-0 m-auto hidden size-2 rounded-full peer-checked:block forced-colors:hidden!"
                    />
                )}
            </span>
            <span className={cx("min-w-0 wrap-anywhere", rest.disabled === true && "opacity-50")}>
                {children}
            </span>
        </label>
    );
}

export function Checkbox(props: ChoiceInputProps) {
    return <ChoiceInput {...props} type="checkbox" />;
}

/** The browser keeps radios of one `name` in one group; Kumo's need a group component around them. */
export function Radio(props: ChoiceInputProps) {
    return <ChoiceInput {...props} type="radio" />;
}
