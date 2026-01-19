type IfProps = {
    condition?: boolean;
    children: React.ReactElement;
};

export function If({ condition = false, children }: IfProps) {
    return condition ? children : null;
}