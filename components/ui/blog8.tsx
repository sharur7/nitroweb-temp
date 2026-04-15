import { ArrowRight } from "lucide-react";

import { Card } from "@/components/ui/card";
import { track } from "@/lib/posthog";

interface Post {
    id: string;
    title: string;
    summary: string;
    label: string;
    author: string;
    published: string;
    url: string;
    image: string;
    tags?: string[];
}

interface Blog8Props {
    heading?: string;
    description?: string;
    posts?: Post[];
}

const Blog8 = ({
    heading = "Blog Posts",
    description = "Discover the latest insights and tutorials about modern web development, UI design, and component-driven architecture.",
    posts = [],
}: Blog8Props) => {
    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4 flex flex-col items-center gap-16">
                <div className="text-center">
                    <h2 className="mx-auto mb-6 text-pretty text-3xl font-bold md:text-4xl lg:max-w-3xl font-poppins text-foreground">
                        {heading}
                    </h2>
                    <p className="mx-auto max-w-2xl text-foreground/50 md:text-lg">
                        {description}
                    </p>
                </div>

                <div className="grid gap-y-10 sm:grid-cols-12 sm:gap-y-12 md:gap-y-16 lg:gap-y-20 w-full max-w-6xl">
                    {posts.map((post) => (
                        <Card
                            key={post.id}
                            className="order-last border-0 bg-transparent shadow-none sm:order-first sm:col-span-12 lg:col-span-10 lg:col-start-2"
                        >
                            <div className="grid gap-y-6 sm:grid-cols-10 sm:gap-x-5 sm:gap-y-0 md:items-center md:gap-x-8 lg:gap-x-12">
                                <div className="sm:col-span-5">
                                    <div className="mb-4 md:mb-6">
                                        <div className="flex flex-wrap gap-3 text-xs uppercase tracking-wider text-foreground/40 md:gap-5 lg:gap-6 font-bold">
                                            {post.tags?.map((tag) => <span key={tag}>{tag}</span>)}
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold md:text-2xl lg:text-3xl text-foreground font-poppins">
                                        <a
                                            href={post.url}
                                            target="_blank"
                                            className="hover:text-sky-blue transition-colors"
                                            onClick={() => track('blog_post_clicked', {
                                                post_id: post.id,
                                                post_title: post.title,
                                                post_label: post.label,
                                                post_tags: post.tags,
                                                post_author: post.author,
                                                destination_url: post.url,
                                                click_target: 'title',
                                            })}
                                        >
                                            {post.title}
                                        </a>
                                    </h3>
                                    <p className="mt-4 text-foreground/50 md:mt-5 leading-relaxed">
                                        {post.summary}
                                    </p>
                                    <div className="mt-6 flex items-center space-x-4 text-sm md:mt-8">
                                        <span className="text-foreground/40 font-medium">{post.author}</span>
                                        <span className="text-foreground/20">•</span>
                                        <span className="text-foreground/40">{post.published}</span>
                                    </div>
                                    <div className="mt-6 flex items-center space-x-2 md:mt-8">
                                        <a
                                            href={post.url}
                                            target="_blank"
                                            className="inline-flex items-center font-bold text-foreground hover:text-sky-blue transition-colors md:text-base"
                                            onClick={() => track('blog_post_clicked', {
                                                post_id: post.id,
                                                post_title: post.title,
                                                post_label: post.label,
                                                post_tags: post.tags,
                                                post_author: post.author,
                                                destination_url: post.url,
                                                click_target: 'read_more',
                                            })}
                                        >
                                            <span>Read more</span>
                                            <ArrowRight className="ml-2 size-4 transition-transform" />
                                        </a>
                                    </div>
                                </div>
                                <div className="order-first sm:order-last sm:col-span-5">
                                    <a
                                        href={post.url}
                                        target="_blank"
                                        className="block group"
                                        onClick={() => track('blog_post_clicked', {
                                            post_id: post.id,
                                            post_title: post.title,
                                            post_label: post.label,
                                            post_tags: post.tags,
                                            post_author: post.author,
                                            destination_url: post.url,
                                            click_target: 'image',
                                        })}
                                    >
                                        <div className="aspect-[16/9] overflow-clip rounded-xl border border-border">
                                            <img
                                                src={post.image}
                                                alt={post.title}
                                                className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:opacity-80"
                                            />
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export { Blog8 };
