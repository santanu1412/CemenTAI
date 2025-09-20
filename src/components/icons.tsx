export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M50 0L100 28.87V86.6L50 115.47L0 86.6V28.87L50 0Z" fill="hsl(var(--primary))"/>
        <path d="M50 16.67L83.33 35.55V73.33L50 92.21L16.67 73.33V35.55L50 16.67Z" stroke="hsl(var(--card))" strokeWidth="8"/>
        <path d="M50 44.44L66.67 53.89V73.33L50 82.78L33.33 73.33V53.89L50 44.44Z" fill="hsl(var(--accent))"/>
    </svg>
);
