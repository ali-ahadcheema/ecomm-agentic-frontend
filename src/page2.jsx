import { useState } from "react";

export function Page2() {
    return (
        <div className="min-h-screen">
            <div className="text-center mt-8">
                <h1 className="text-amber-600 font-bold text-2xl">Latest News</h1>
                <h1 className="text-black font-bold text-3xl ">Fashion New Trends</h1>
            </div>
            <div className="flex flex-col items-center sm:flex-row sm:flex-wrap gap-6 justify-center mt-8 px-4">
                {/* Card 1 */}
                <div className="w-80 flex flex-col items-center">
                    <div className="relative w-full h-60 overflow-hidden">
                        <img
                            className="w-full h-full object-cover"
                            src="https://plain-eeur-prod-public.komododecks.com/202610/30/QnJSWtRC3yMZ8kKJkdeW/image.jpg"
                            alt="Blog Post"
                        />
                    </div>
                    {/* Text Overlay Box */}
                    <div className="relative -mt-12 bg-white p-6 shadow-md w-[85%] z-10 transition-transform duration-300 hover:-translate-y-2">
                        <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                            <span>📅</span> 16 February 2020
                        </div>
                        <h3 className="font-semibold text-gray-800 text-sm md:text-base leading-snug mb-4">
                            What Curling Irons Are The Best Ones
                        </h3>
                        <a href="#" className="text-xs font-bold tracking-widest text-black border-b-2 border-black pb-1 uppercase hover:text-red-500 hover:border-red-500">
                            Read More
                        </a>
                    </div>
                </div>

                {/* Card 2 */}
                <div className="w-80 flex flex-col items-center">
                    <div className="relative w-full h-60 overflow-hidden">
                        <img
                            className="w-full h-full object-cover"
                            src="https://plain-eeur-prod-public.komododecks.com/202610/30/DVdgFnl3rZTtyoklohD7/image.jpg"
                            alt="Blog Post"
                        />
                    </div>
                    {/* Text Overlay Box */}
                    <div className="relative -mt-12 bg-white p-6 shadow-md w-[85%] z-10 transition-transform duration-300 hover:-translate-y-3">
                        <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                            <span>📅</span> 21 February 2020
                        </div>
                        <h3 className="font-semibold text-gray-800 text-sm md:text-base leading-snug mb-4">
                            Eternity Bands Do Last Forever
                        </h3>
                        <a href="#" className="text-xs font-bold tracking-widest text-black border-b-2 border-black pb-1 uppercase hover:text-red-500 hover:border-red-500">
                            Read More
                        </a>
                    </div>
                </div>

                {/* Card 3 */}
                <div className="w-80 flex flex-col items-center">
                    <div className="relative w-full h-60 overflow-hidden">
                        <img
                            className="w-full h-full object-cover"
                            src="https://plain-eeur-prod-public.komododecks.com/202610/30/1SDV2eZJqoweQ5uB8AYg/image.jpg"
                            alt="Blog Post"
                        />
                    </div>
                    {/* Text Overlay Box */}
                    <div className="relative -mt-12 bg-white p-6 shadow-md w-[85%] z-10 transition-transform duration-300 hover:-translate-y-2">
                        <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                            <span>📅</span> 28 February 2020
                        </div>
                        <h3 className="font-semibold text-gray-800 text-sm md:text-base leading-snug mb-4">
                            The Health Benefits Of Sunglasses
                        </h3>
                        <a href="#" className="text-xs font-bold tracking-widest text-black border-b-2 border-black pb-1 uppercase hover:text-red-500 hover:border-red-500">
                            Read More
                        </a>
                    </div>
                </div>
            </div>

        </div>
    )
}