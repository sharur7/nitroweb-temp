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
            "bg-black text-white",
            "py-12 sm:py-24 md:py-32 px-0",
            className
        )}>
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 text-center sm:gap-16">
                <div className="flex flex-col items-center gap-4 px-4 sm:gap-8">
                    <h2 className="max-w-[720px] text-4xl font-bold leading-tight sm:text-6xl sm:leading-tight tracking-tight text-white">
                        {title}
                    </h2>
                    <p className="text-lg max-w-[600px] font-medium text-white/50 sm:text-xl">
                        {description}
                    </p>
                </div>

                <div className="relative flex w-full flex-col items-center justify-center overflow-hidden py-10">
                    <div className="group flex overflow-hidden p-2 [--gap:2rem] [gap:var(--gap)] flex-row [--duration:60s]">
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
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-black via-black/80 to-transparent z-10" />
                </div>
            </div>
        </section>
    )
}
