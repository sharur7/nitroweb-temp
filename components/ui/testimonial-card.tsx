import { cn } from "@/lib/utils"
import { Avatar, AvatarImage } from "@/components/ui/avatar"

export interface TestimonialAuthor {
    name: string
    handle: string
    avatar: string
}

export interface TestimonialCardProps {
    author: TestimonialAuthor
    text: string
    href?: string
    className?: string
}

export function TestimonialCard({
    author,
    text,
    href,
    className
}: TestimonialCardProps) {
    const Card = href ? 'a' : 'div'

    return (
        <Card
            {...(href ? { href } : {})}
            className={cn(
                "flex flex-col rounded-2xl border border-border",
                "bg-card/70 backdrop-blur-sm",
                "p-6 text-start",
                "hover:bg-muted/90",
                "min-w-[320px] max-w-[320px] shrink-0",
                "transition-all duration-300 group/card",
                className
            )}
        >
            <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border border-border">
                    <AvatarImage src={author.avatar} alt={author.name} />
                </Avatar>
                <div className="flex flex-col items-start gap-1 font-poppins">
                    <h3 className="text-sm font-bold leading-none text-foreground tracking-tight">
                        {author.name}
                    </h3>
                    <p className="text-[11px] font-medium text-foreground/40 uppercase tracking-wider">
                        {author.handle}
                    </p>
                </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-foreground/70 font-normal font-poppins">
                &quot;{text}&quot;
            </p>
        </Card>
    )
}
