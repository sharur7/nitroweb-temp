import { cn } from "@/lib/utils"
import { TestimonialCard, TestimonialAuthor } from "@/components/ui/testimonial-card"

interface TestimonialsSectionProps {
    title: string
    description: string
    testimonials: Array<{
        author: TestimonialAuthor
        text: string
        href?: string
    }>
    className?: string
}

export function TestimonialsSection({
    title,
    description,
    testimonials,
    className
}: TestimonialsSectionProps) {
    return (
        <section className={cn(
            "bg-background text-foreground",
            "py-10 sm:py-12 md:py-16 px-0",
            className
        )}>
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 text-center sm:gap-16">
                <div className="flex flex-col items-center gap-4 px-4 sm:gap-6 font-poppins">
                    <h2 className="text-balance text-3xl font-bold leading-[0.95] sm:text-4xl md:text-5xl font-poppins text-foreground">
                        {title}
                    </h2>
                    <p className="mt-5 max-w-xl text-sm text-muted-foreground font-poppins">
                        {description}
                    </p>
                </div>

                <div className="relative flex w-full flex-col items-center justify-center overflow-hidden py-10">
                    <div className="group flex overflow-hidden p-2 [--gap:2rem] [gap:var(--gap)] flex-row [--duration:143s]">
                        <div className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row group-hover:[animation-play-state:paused]">
                            {/* Original Set */}
                            {testimonials.map((testimonial, i) => (
                                <TestimonialCard
                                    key={`set1-${i}`}
                                    {...testimonial}
                                />
                            ))}
                            {/* Duplicate for seamless loop */}
                            {testimonials.map((testimonial, i) => (
                                <TestimonialCard
                                    key={`set2-${i}`}
                                    {...testimonial}
                                />
                            ))}
                            {/* Triplicate for extra safety on wide screens */}
                            {testimonials.map((testimonial, i) => (
                                <TestimonialCard
                                    key={`set3-${i}`}
                                    {...testimonial}
                                />
                            ))}
                        </div>
                        {/* Duplicate the entire div to ensure constant coverage */}
                        <div className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row group-hover:[animation-play-state:paused]" aria-hidden="true">
                            {testimonials.map((testimonial, i) => (
                                <TestimonialCard
                                    key={`set4-${i}`}
                                    {...testimonial}
                                />
                            ))}
                            {testimonials.map((testimonial, i) => (
                                <TestimonialCard
                                    key={`set5-${i}`}
                                    {...testimonial}
                                />
                            ))}
                            {testimonials.map((testimonial, i) => (
                                <TestimonialCard
                                    key={`set6-${i}`}
                                    {...testimonial}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Gradient Fades */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background via-background/80 to-transparent z-10" />
                </div>
            </div>
        </section>
    )
}
