

export function Page1() {
    return (
        <>
            <div className="mt-20 mx-auto grid grid-cols-1 md:grid-cols-2 items-center max-w-6xl w-full gap-0 px-6">

                {/* Left: Text */}
                <div className="relative z-10 md:pl-24 flex flex-col justify-center">
                    <h2 className="text-4xl md:text-5xl font-semibold text-black leading-tight">
                        Clothing
                        <br />
                        Collections 2030
                    </h2>

                    <a
                        href="#shop"
                        className="mt-6 inline-block w-fit text-black font-semibold tracking-[0.3em] text-sm border-b-2 border-red-500 pb-2 hover:text-red-500 transition"
                    >
                        SHOP NOW
                    </a>
                </div>

                {/* Right: Image */}
                <div className="flex justify-start mt-10 md:mt-0">
                    <img
                        src="https://plain-eeur-prod-public.komododecks.com/202611/15/m3AUbahET9QZge3r7y97/image.png"
                        alt="Men Clothing Collection"
                        className="w-full md:w-[400px] h-[450px] md:h-[500px] object-cover"
                    />
                </div>

            </div>

            {/* Bottom Categories Section */}
            < div className="max-w-[1350px] mx-auto px-6 lg:px-10 py-16" >

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

                    {/* Left: Accessories */}
                    <div className="flex flex-col">

                        <div className="w-[400px] h-[300px] lg:h-[500px] bg-[#F3F2EE] overflow-hidden">
                            <img
                                src="https://plain-eeur-prod-public.komododecks.com/202611/15/2rlw3suATflSedt0lpMe/image.jpg"
                                alt="Accessories Sunglasses"
                                className="w-full h-full object-cover hover:scale-105 transition duration-500"
                            />
                        </div>

                        <div className="mt-8">
                            <h2 className="text-4xl lg:text-5xl font-medium text-[#111111]">
                                Accessories
                            </h2>

                            <button className="mt-6 font-semibold tracking-[0.25em] text-sm border-b-2 border-black pb-2 hover:text-[#E53637] hover:border-[#E53637] transition">
                                SHOP NOW
                            </button>
                        </div>

                    </div>


                    {/* Right: Shoes */}
                    <div className="relative flex items-center min-h-[500px] lg:min-h-[650px]">

                        {/* Shoes Image */}
                        <div className="w-[400px] h-[400px] lg:h-[500px] bg-[#F3F2EE] overflow-hidden">
                            <img
                                src="https://plain-eeur-prod-public.komododecks.com/202611/15/MC8PsMzvAWvSbmQeiPsB/image.jpg"
                                alt="Shoes Spring Collection"
                                className="w-full h-full object-cover hover:scale-105 transition duration-500"
                            />
                        </div>

                        {/* Text Overlay */}
                        <div className="absolute left-0 lg:-left-60 top-1/2 -translate-y-1/2 z-10 bg-white/90 lg:bg-transparent py-6 pr-5">

                            <h2 className="text-4xl lg:text-5xl font-medium text-[#111111] leading-tight">
                                Shoes Spring
                                <br />
                                2030
                            </h2>

                            <button className="mt-7 font-semibold tracking-[0.25em] text-sm border-b-2 border-black pb-2 hover:text-[#E53637] hover:border-[#E53637] transition">
                                SHOP NOW
                            </button>

                        </div>

                    </div>

                </div>

            </div >


        </>

    )
}