import type {ReactNode} from "react";

type LabelProps = {
    children: ReactNode;
};

export default function Label({children}: LabelProps) {
    return (
        <span
            className="inline-flex items-center gap-2 rounded-full border border-orange-400/50 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-orange-200">
      <i className="size-1.5 rounded-full bg-orange-400"/>
            {children}
    </span>
    );
}