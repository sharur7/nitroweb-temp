"use client";
import React, { useRef } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";

export const ContainerScroll = ({
    titleComponent,
    children,
}: {
    titleComponent: string | React.ReactNode;
    children: React.ReactNode;
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
    });
    const [isMobile, setIsMobile] = React.useState(false);

    React.useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => {
            window.removeEventListener("resize", checkMobile);
        };
    }, []);

    const scaleDimensions = () => {
        return isMobile ? [0.9, 1] : [1.05, 1];
    };

    const rotate = useTransform(scrollYProgress, [0, 1], [20, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], scaleDimensions());
    const translate = useTransform(scrollYProgress, [0, 1], [0, -100]);

    return (
        <div
            className="relative flex h-[48rem] sm:h-[52rem] md:h-[80rem] items-start justify-center p-2 pt-2 sm:pt-4 md:items-center md:p-20"
            ref={containerRef}
        >
            <div
                className="py-6 sm:py-20 md:py-40 w-full relative"
                style={{
                    perspective: "1000px",
                }}
            >
                <Header translate={translate} titleComponent={titleComponent} />
                <div className="pointer-events-none absolute left-1/2 top-[54%] z-0 h-[220px] w-[78%] -translate-x-1/2 rounded-full opacity-75 blur-[90px]">
                    <div
                        className="h-full w-full"
                        style={{
                            background:
                                "radial-gradient(circle at center, rgba(24,124,244,0.36) 0%, rgba(5,163,253,0.18) 34%, rgba(24,124,244,0.08) 52%, transparent 74%)",
                        }}
                    />
                </div>
                <Card rotate={rotate} translate={translate} scale={scale}>
                    {children}
                </Card>
            </div>
        </div>
    );
};

export const Header = ({ translate, titleComponent }: { translate: MotionValue<number>; titleComponent: React.ReactNode }) => {
    return (
        <motion.div
            style={{
                translateY: translate,
            }}
            className="div max-w-5xl mx-auto text-center"
        >
            {titleComponent}
        </motion.div>
    );
};

export const Card = ({
    rotate,
    scale,
    children,
}: {
    rotate: MotionValue<number>;
    scale: MotionValue<number>;
    translate: MotionValue<number>;
    children: React.ReactNode;
}) => {
    return (
        <motion.div
            style={{
                rotateX: rotate,
                scale,
                boxShadow:
                    "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003",
            }}
            className="mx-auto -mt-6 sm:-mt-12 h-[22rem] sm:h-[28rem] md:h-[40rem] w-full max-w-5xl rounded-[20px] sm:rounded-[30px] border-4 sm:border-8 md:border-[10px] border-border bg-muted dark:border-[#232323] dark:bg-[#111111] p-1 md:p-2 shadow-2xl"
        >
            <div className="h-full w-full overflow-hidden rounded-2xl bg-card md:rounded-2xl md:p-2">
                {children}
            </div>
        </motion.div>
    );
};
