import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
} from "@/components/ui/card";

interface Post {
    id: string;
    title: string;
    summary: string;
    label: string;
    author: string;
    published: string;
    url: string;
    image: string;
}

interface Blog7Props {
    tagline?: string;
    heading?: string;
    description?: string;
    buttonText?: string;
    buttonUrl?: string;
    posts?: Post[];
}

const Blog7 = ({
    tagline = "Latest Updates",
    heading = "Blog Posts",
    description = "Discover the latest trends, tips, and best practices in modern web development. From UI components to design systems, stay updated with our expert insights.",
    buttonText = "View all articles",
    buttonUrl = "https://shadcnblocks.com",
    posts = [
        {
            id: "post-1",
            title: "Getting Started with shadcn/ui Components",
            summary:
                "Learn how to quickly integrate and customize shadcn/ui components in your Next.js projects. We'll cover installation, theming, and best practices for building modern interfaces.",
            label: "Tutorial",
            author: "Sarah Chen",
            published: "1 Jan 2024",
            url: "https://shadcnblocks.com",
            image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2069&auto=format&fit=crop",
        },
        {
            id: "post-2",
            title: "Building Accessible Web Applications",
            summary:
                "Explore how to create inclusive web experiences using shadcn/ui's accessible components. Discover practical tips for implementing ARIA labels, keyboard navigation, and semantic HTML.",
            label: "Accessibility",
            author: "Marcus Rodriguez",
            published: "1 Jan 2024",
            url: "https://shadcnblocks.com",
            image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop",
        },
        {
            id: "post-3",
            title: "Modern Design Systems with Tailwind CSS",
            summary:
                "Dive into creating scalable design systems using Tailwind CSS and shadcn/ui. Learn how to maintain consistency while building flexible and maintainable component libraries.",
            label: "Design Systems",
            author: "Emma Thompson",
            published: "1 Jan 2024",
            url: "https://shadcnblocks.com",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
        },
    ],
}: Blog7Props) => {
    return (
        <section className="py-32 bg-background text-foreground">
            <div className="container mx-auto flex flex-col items-center gap-16 lg:px-16">
                <div className="text-center">
                    <Badge variant="secondary" className="mb-6 bg-muted/90 text-foreground border-border">
                        {tagline}
                    </Badge>
                    <h2 className="mb-3 text-pretty text-3xl font-bold md:mb-4 md:text-4xl lg:mb-6 lg:max-w-3xl lg:text-5xl font-poppins">
                        {heading}
                    </h2>
                    <p className="mb-8 text-foreground/50 md:text-base lg:max-w-2xl lg:text-lg">
                        {description}
                    </p>
                    <Button variant="link" className="w-full sm:w-auto text-foreground hover:text-sky-blue" asChild>
                        <a href={buttonUrl} target="_blank">
                            {buttonText}
                            <ArrowRight className="ml-2 size-4" />
                        </a>
                    </Button>
                </div>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                    {posts.map((post) => (
                        <Card key={post.id} className="grid grid-rows-[auto_auto_1fr_auto] bg-[#0A0A0A] border-border overflow-hidden group">
                            <div className="aspect-[16/9] w-full overflow-hidden">
                                <a
                                    href={post.url}
                                    target="_blank"
                                    className="transition-opacity duration-200 fade-in hover:opacity-70"
                                >
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                                    />
                                </a>
                            </div>
                            <CardHeader>
                                <h3 className="text-lg font-bold hover:text-sky-blue md:text-xl transition-colors font-poppins">
                                    <a href={post.url} target="_blank">
                                        {post.title}
                                    </a>
                                </h3>
                            </CardHeader>
                            <CardContent>
                                <p className="text-foreground/50 text-sm line-clamp-3">{post.summary}</p>
                            </CardContent>
                            <CardFooter>
                                <a
                                    href={post.url}
                                    target="_blank"
                                    className="flex items-center text-foreground text-sm font-bold hover:text-sky-blue transition-colors"
                                >
                                    Read more
                                    <ArrowRight className="ml-2 size-4" />
                                </a>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export { Blog7 };
