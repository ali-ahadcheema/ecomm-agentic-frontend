import { useState } from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { Mail } from "lucide-react";
export function Botom() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-10 lg:px-24 pb-10 bg-black">

            <div className="mt-10 ">
                <h1 className="text-white font-bold text-2xl ">AVIAL FASHION</h1>
                <p className="text-[#b7b7b7] mt-2">
                    The customer is at the heart of<br></br> our unique
                    business model, which includes design.
                </p>

                <div className="flex gap-2 mt-4">
                    <img className="h-8 w-12" src="https://plain-eeur-prod-public.komododecks.com/202611/04/y0OjlvawB3ZEIbfX5260/image.jpg"></img>
                    <img className="h-8 w-12" src="https://plain-eeur-prod-public.komododecks.com/202611/04/lSRkPQOc6D5BqK64Mikz/image.png"></img>
                </div>


            </div>
            <div className="mt-10">
                <h1 className="text-white font-medium">SHOPPING</h1>
                <table className="flex flex-col gap-2 text-[#b7b7b7] mt-4">
                    <td>Clothing store</td>
                    <td>Trending shoes</td>
                    <td>Accessories</td>
                    <td>Sale</td>
                </table>
            </div>

            <div className="mt-10">
                <h1 className="text-white font-medium">SHOPPING</h1>
                <table className="flex flex-col gap-2 text-[#b7b7b7] mt-4">
                    <td>Contact us</td>
                    <td>Payment methods</td>
                    <td>Delivery</td>
                    <td>Return & Exchange</td>
                </table>
            </div>

            <div className="mt-10">
                <h1 className="text-white font-medium">NewLetter</h1>
                <p className="text-[#b7b7b7]  mt-4">Be the first to know about <br></br>new arrivals, look books, sales & promos!</p>
                <div className="flex  mt-3">
                    <input className=" mr-11 text-gray-200 bg-transparent border-none outline-none " placeholder="Your eamil"></input>
                    <Mail className="h-6 w-6 text-white"></Mail>
                </div>
                <div className="bg-white h-[1px] w-40 "></div>
            </div>

            <div className="h-[1px]  mt-10 bg-[#4D4D4D] w-5xl"></div>

        </div >
    )
}