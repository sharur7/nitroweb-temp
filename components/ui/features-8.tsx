import { Card, CardContent } from '@/components/ui/card'
import { Shield, Users, Terminal, Layers } from 'lucide-react'

export function Features() {
    return (
        <section className="bg-background py-16 md:py-32">
            <div className="mx-auto max-w-3xl lg:max-w-5xl px-6">
                <div className="relative">
                    <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-6">
                        {/* ── Card 1: 100% Type-Safe ── */}
                        <Card className="relative col-span-full flex overflow-hidden lg:col-span-2 bg-white/[0.03] border-border">
                            <CardContent className="relative m-auto size-fit pt-6">
                                <div className="relative flex h-24 w-56 items-center">
                                    <svg className="text-[#187CF4]/10 absolute inset-0 size-full" viewBox="0 0 254 104" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M112.891 97.7022C140.366 97.0802 171.004 94.6715 201.087 87.5116C210.43 85.2881 219.615 82.6412 228.284 78.2473C232.198 76.3179 235.905 73.9942 239.348 71.3124C241.85 69.2557 243.954 66.7571 245.555 63.9408C249.34 57.3235 248.281 50.5341 242.498 45.6109C239.033 42.7237 235.228 40.2703 231.169 38.3054C219.443 32.7209 207.141 28.4382 194.482 25.534C184.013 23.1927 173.358 21.7755 162.64 21.2989C161.376 21.3512 160.113 21.181 158.908 20.796C158.034 20.399 156.857 19.1682 156.962 18.4535C157.115 17.8927 157.381 17.3689 157.743 16.9139C158.104 16.4588 158.555 16.0821 159.067 15.8066C160.14 15.4683 161.274 15.3733 162.389 15.5286C179.805 15.3566 196.626 18.8373 212.998 24.462C220.978 27.2494 228.798 30.4747 236.423 34.1232C240.476 36.1159 244.202 38.7131 247.474 41.8258C254.342 48.2578 255.745 56.9397 251.841 65.4892C249.793 69.8582 246.736 73.6777 242.921 76.6327C236.224 82.0192 228.522 85.4602 220.502 88.2924C205.017 93.7847 188.964 96.9081 172.738 99.2109C153.442 101.949 133.993 103.478 114.506 103.79C91.1468 104.161 67.9334 102.97 45.1169 97.5831C36.0094 95.5616 27.2626 92.1655 19.1771 87.5116C13.839 84.5746 9.1557 80.5802 5.41318 75.7725C-0.54238 67.7259 -1.13794 59.1763 3.25594 50.2827C5.82447 45.3918 9.29572 41.0315 13.4863 37.4319C24.2989 27.5721 37.0438 20.9681 50.5431 15.7272C68.1451 8.8849 86.4883 5.1395 105.175 2.83669C129.045 0.0992292 153.151 0.134761 177.013 2.94256C197.672 5.23215 218.04 9.01724 237.588 16.3889C240.089 17.3418 242.498 18.5197 244.933 19.6446C246.627 20.4387 247.725 21.6695 246.997 23.615C246.455 25.1105 244.814 25.5605 242.63 24.5811C230.322 18.9961 217.233 16.1904 204.117 13.4376C188.761 10.3438 173.2 8.36665 157.558 7.52174C129.914 5.70776 102.154 8.06792 75.2124 14.5228C60.6177 17.8788 46.5758 23.2977 33.5102 30.6161C26.6595 34.3329 20.4123 39.0673 14.9818 44.658C12.9433 46.8071 11.1336 49.1622 9.58207 51.6855C4.87056 59.5336 5.61172 67.2494 11.9246 73.7608C15.2064 77.0494 18.8775 79.925 22.8564 82.3236C31.6176 87.7101 41.3848 90.5291 51.3902 92.5804C70.6068 96.5773 90.0219 97.7419 112.891 97.7022Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    <span className="mx-auto block w-fit text-5xl font-semibold text-[#187CF4]">100%</span>
                                </div>
                                <h2 className="mt-6 text-center text-3xl font-bold leading-[0.95] text-foreground font-poppins">100% Type-Safe</h2>
                                <p className="mt-4 text-center text-sm text-muted-foreground font-poppins max-w-xs mx-auto leading-relaxed">Zod schemas and full TypeScript inference. Define your tool's input once,types, validation, and JSON schemas are generated for you.</p>
                            </CardContent>
                        </Card>

                        {/* ── Card 2: Secure by Default ── */}
                        <Card className="relative col-span-full overflow-hidden sm:col-span-3 lg:col-span-2 bg-white/[0.03] border-border">
                            <CardContent className="pt-6">
                                <div className="relative mx-auto flex aspect-square size-32 rounded-full border border-[#187CF4]/15 before:absolute before:-inset-2 before:rounded-full before:border before:border-[#187CF4]/8">
                                    <svg className="m-auto h-fit w-24" viewBox="0 0 212 143" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            className="text-foreground/20"
                                            d="M44.0209 55.3542C43.1945 54.7639 42.6916 54.0272 42.5121 53.1442C42.3327 52.2611 42.5995 51.345 43.3125 50.3958C50.632 40.3611 59.812 32.5694 70.8525 27.0208C81.8931 21.4722 93.668 18.6979 106.177 18.6979C118.691 18.6979 130.497 21.3849 141.594 26.7587C152.691 32.1326 161.958 39.8936 169.396 50.0417C170.222 51.1042 170.489 52.0486 170.196 52.875C169.904 53.7014 169.401 54.4097 168.688 55C167.979 55.5903 167.153 55.8571 166.208 55.8004C165.264 55.7437 164.438 55.2408 163.729 54.2917C157.236 45.0833 148.885 38.0307 138.675 33.1337C128.466 28.2368 117.633 25.786 106.177 25.7812C94.7257 25.7812 83.9827 28.2321 73.948 33.1337C63.9132 38.0354 55.5903 45.0881 48.9792 54.2917C48.2709 55.3542 47.4445 55.9444 46.5 56.0625C45.5556 56.1806 44.7292 55.9444 44.0209 55.3542Z"
                                            fill="currentColor"
                                        />
                                        <path className="text-[#187CF4]" d="M3 72H209" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                                        <defs>
                                            <linearGradient id="paint0_feat_linear" x1="106.385" y1="1.34375" x2="106" y2="72" gradientUnits="userSpaceOnUse">
                                                <stop stopColor="white" stopOpacity="0" />
                                                <stop offset="1" stopColor="white" />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>
                                <div className="relative z-10 mt-6 space-y-2 text-center">
                                    <h2 className="text-xl font-bold leading-[0.95] text-foreground font-poppins">Secure by Default</h2>
                                    <p className="text-sm text-muted-foreground font-poppins leading-relaxed">JWT, OAuth 2.1, and API Key modules that drop in with one import. Guards and pipes handle the rest. Your security team will love this.</p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* ── Card 3: Blazing Fast ── */}
                        <Card className="relative col-span-full overflow-hidden sm:col-span-3 lg:col-span-2 bg-white/[0.03] border-border">
                            <CardContent className="pt-6">
                                <div className="pt-6 lg:px-6">
                                    <svg className="text-foreground/30 w-full" viewBox="0 0 386 123" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <rect width="386" height="123" rx="10" />
                                        <g clipPath="url(#clip0_feat3)">
                                            <circle cx="29" cy="29" r="15" fill="#187CF4" fillOpacity="0.15" />
                                            <path d="M29 23V35" stroke="#187CF4" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M35 29L29 35L23 29" stroke="#187CF4" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </g>
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M3 123C3 123 14.3298 94.153 35.1282 88.0957C55.9266 82.0384 65.9333 80.5508 65.9333 80.5508C65.9333 80.5508 80.699 80.5508 92.1777 80.5508C103.656 80.5508 100.887 63.5348 109.06 63.5348C117.233 63.5348 117.217 91.9728 124.78 91.9728C132.343 91.9728 142.264 78.03 153.831 80.5508C165.398 83.0716 186.825 91.9728 193.761 91.9728C200.697 91.9728 206.296 63.5348 214.07 63.5348C221.844 63.5348 238.653 93.7771 244.234 91.9728C249.814 90.1684 258.8 60 266.19 60C272.075 60 284.1 88.057 286.678 88.0957C294.762 88.2171 300.192 72.9284 305.423 72.9284C312.323 72.9284 323.377 65.2437 335.553 63.5348C347.729 61.8259 348.218 82.07 363.639 80.5508C367.875 80.1335 372.949 82.2017 376.437 87.1008C379.446 91.3274 381.054 97.4325 382.521 104.647C383.479 109.364 382.521 123 382.521 123"
                                            fill="url(#paint0_feat3_linear)"
                                        />
                                        <path
                                            className="text-foreground"
                                            d="M3 121.077C3 121.077 15.3041 93.6691 36.0195 87.756C56.7349 81.8429 66.6632 80.9723 66.6632 80.9723C66.6632 80.9723 80.0327 80.9723 91.4656 80.9723C102.898 80.9723 100.415 64.2824 108.556 64.2824C116.696 64.2824 117.693 92.1332 125.226 92.1332C132.759 92.1332 142.07 78.5115 153.591 80.9723C165.113 83.433 186.092 92.1332 193 92.1332C199.908 92.1332 205.274 64.2824 213.017 64.2824C220.76 64.2824 237.832 93.8946 243.39 92.1332C248.948 90.3718 257.923 60.5 265.284 60.5C271.145 60.5 283.204 87.7182 285.772 87.756C293.823 87.8746 299.2 73.0802 304.411 73.0802C311.283 73.0802 321.425 65.9506 333.552 64.2824C345.68 62.6141 346.91 82.4553 362.27 80.9723C377.629 79.4892 383 106.605 383 106.605"
                                            stroke="currentColor"
                                            strokeWidth="3"
                                        />
                                        <defs>
                                            <linearGradient id="paint0_feat3_linear" x1="3" y1="60" x2="3" y2="123" gradientUnits="userSpaceOnUse">
                                                <stop stopColor="#187CF4" stopOpacity="0.12" />
                                                <stop offset="1" stopColor="#187CF4" stopOpacity="0.01" />
                                            </linearGradient>
                                            <clipPath id="clip0_feat3">
                                                <rect width="358" height="30" fill="white" transform="translate(14 14)" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </div>
                                <div className="relative z-10 mt-14 space-y-2 text-center">
                                    <h2 className="text-xl font-bold leading-[0.95] text-foreground font-poppins">Blazing Fast DX</h2>
                                    <p className="text-sm text-muted-foreground font-poppins leading-relaxed">Hot reload, CLI generators, starter templates. Change a decorator, see it live. The same speed you expect from modern web development.</p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* ── Card 4: Modular Architecture ── */}
                        <Card className="relative col-span-full overflow-hidden lg:col-span-3 bg-white/[0.03] border-border">
                            <CardContent className="grid pt-6 sm:grid-cols-2">
                                <div className="relative z-10 flex flex-col justify-between space-y-12 lg:space-y-6">
                                    <div className="relative flex aspect-square size-12 rounded-full border border-[#187CF4]/15 before:absolute before:-inset-2 before:rounded-full before:border before:border-[#187CF4]/8">
                                        <Layers className="m-auto size-5 text-foreground" strokeWidth={1} />
                                    </div>
                                    <div className="space-y-2">
                                        <h2 className="text-xl font-bold leading-[0.95] text-foreground font-poppins">Modular Architecture</h2>
                                        <p className="text-sm text-muted-foreground font-poppins leading-relaxed">NestJS-inspired modules with dependency injection. Organize tools, resources, and providers the way you already think about backend architecture.</p>
                                    </div>
                                </div>
                                <div className="rounded-tl-xl relative -mb-6 -mr-6 mt-6 h-fit border-l border-t border-border p-6 py-6 sm:ml-6">
                                    <div className="absolute left-3 top-2 flex gap-1">
                                        <span className="block size-2 rounded-full border border-[#187CF4]/20 bg-[#187CF4]/10"></span>
                                        <span className="block size-2 rounded-full border border-border bg-muted/90"></span>
                                        <span className="block size-2 rounded-full border border-border bg-muted/90"></span>
                                    </div>
                                    {/* Code preview */}
                                    <pre className="mt-4 text-xs text-foreground/50 font-mono leading-5 overflow-hidden">
                                        {`@Module({
  imports: [
    AuthModule,
    DatabaseModule
  ],
  tools: [SearchTool],
  providers: [AIService]
})
export class AppModule {}`}
                                    </pre>
                                </div>
                            </CardContent>
                        </Card>

                        {/* ── Card 5: Built for Teams ── */}
                        <Card className="relative col-span-full overflow-hidden lg:col-span-3 bg-white/[0.03] border-border">
                            <CardContent className="grid h-full pt-6 sm:grid-cols-2">
                                <div className="relative z-10 flex flex-col justify-between space-y-12 lg:space-y-6">
                                    <div className="relative flex aspect-square size-12 rounded-full border border-border before:absolute before:-inset-2 before:rounded-full before:border before:border-border/50">
                                        <Users className="m-auto size-6 text-foreground" strokeWidth={1} />
                                    </div>
                                    <div className="space-y-2">
                                        <h2 className="text-xl font-bold leading-[0.95] text-foreground font-poppins">Built for Teams</h2>
                                        <p className="text-sm text-muted-foreground font-poppins leading-relaxed">MCP Tasks for long-running ops, caching, rate limiting, health checks. Production-grade reliability that's built in, not bolted on.</p>
                                    </div>
                                </div>
                                <div className="relative mt-6 before:absolute before:inset-0 before:mx-auto before:w-px before:border-l before:border-dashed before:border-border sm:-my-6 sm:-mr-6">
                                    <div className="relative flex h-full flex-col justify-center space-y-6 py-6">
                                        <div className="relative flex w-[calc(50%+0.875rem)] items-center justify-end gap-2">
                                            <span className="block h-fit rounded border border-[#187CF4]/15 bg-[#187CF4]/[0.04] px-2 py-1 text-xs text-[#187CF4]/80 shadow-sm font-poppins">@Tool</span>
                                            <div className="ring-black size-7 ring-4">
                                                <div className="size-full rounded-full bg-[#187CF4]/10 border border-[#187CF4]/20 flex items-center justify-center">
                                                    <Terminal size={12} className="text-foreground/70" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="relative ml-[calc(50%-1rem)] flex items-center gap-2">
                                            <div className="ring-black size-8 ring-4">
                                                <div className="size-full rounded-full bg-white/[0.04] border border-border flex items-center justify-center">
                                                    <Shield size={14} className="text-foreground/70" />
                                                </div>
                                            </div>
                                            <span className="block h-fit rounded border border-border bg-muted/70 px-2 py-1 text-xs text-foreground/70 shadow-sm font-poppins">@Guard</span>
                                        </div>
                                        <div className="relative flex w-[calc(50%+0.875rem)] items-center justify-end gap-2">
                                            <span className="block h-fit rounded border border-border bg-muted/70 px-2 py-1 text-xs text-foreground/70 shadow-sm font-poppins">@Module</span>
                                            <div className="ring-black size-7 ring-4">
                                                <div className="size-full rounded-full bg-white/[0.04] border border-border flex items-center justify-center">
                                                    <Layers size={12} className="text-foreground/70" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    )
}
