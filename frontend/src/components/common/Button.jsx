import { cn } from "../../lib/cn";

function Button({ children, className, ...props }) {
    return (
        <button
            className={cn(
                `
            rounded-xl
            bg-yellow-500
            px-5
            py-3
            font-medium
            text-black
            transition
            hover:bg-yellow-400
            `,
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;
