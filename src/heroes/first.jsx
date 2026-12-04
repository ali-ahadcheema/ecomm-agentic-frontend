import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { Page2 } from "../page2";
import { Page } from "../page";
import { Page1 } from "../page1";
export function First() {
    return (
        <>
            <section className="bg-[#F3F2EE] px-6 sm:px-10 lg:px-24 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12 min-h-[85vh]">

                    {/* Left Content */}
                    <div className="ml-0 lg:ml-10 py-16 lg:py-0">

                        <p className="text-[#E53637] tracking-[0.25em] uppercase text-sm sm:text-lg font-medium">
                            Summer Collection
                        </p>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111111] mt-6 leading-[1.15]">
                            Fall - Winter
                            <br />
                            Collections 2030
                        </h1>

                        <p className="text-[#555555] text-lg sm:text-xl mt-7 max-w-xl leading-relaxed">
                            A specialist label creating luxury essentials.
                            Ethically crafted with an unwavering commitment
                            to exceptional quality.
                        </p>

                        <button className="mt-10 bg-black text-white px-8 py-5 tracking-[0.2em] uppercase font-semibold hover:bg-[#E53637] transition duration-300">
                            Shop Now →
                        </button>
                        <div className="flex mt-10 gap-4 text-gray-600 text-xl">
                            <a href="https://facebook.com/yourpage" target="_blank" rel="noreferrer">
                                <FaFacebookF />
                            </a>
                            <a href="https://instagram.com/yourpage" target="_blank" rel="noreferrer">
                                <FaInstagram />
                            </a>
                            <a href="https://facebook.com/yourpage" target="_blank" rel="noreferrer">
                                <FaTwitter />
                            </a>
                        </div>

                    </div>

                    {/* Right Image */}
                    <div className="relative flex justify-center items-center">

                        <div className="absolute w-[80%] h-[75%] bg-[#F3DCDC]/50 rounded-full blur-3xl" />

                        <img
                            src="https://plain-eeur-prod-public.komododecks.com/202611/15/RXIL3zJLcoI3EjgVf2oJ/image.jpg"
                            alt="Male Fashion Collection"
                            className="relative z-10 w-full max-w-[560px] h-[500px] sm:h-[600px] lg:h-[680px] object-contain"
                        />

                    </div>

                </div>
            </section>
            <Page1 />
            <Page />
            <Page2 />
        </>
    );
}
