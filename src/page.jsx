
import { useState, useEffect } from "react";
import axios from "axios";
export function Page() {
    const [product, setproduct] = useState([])

    const [check, setcheck] = useState("best")


    useEffect(() => {
        async function fetch() {
            try {
                const pr = await axios.get(`${import.meta.env.VITE_API}link/products`)
                setproduct(pr.data)
            }
            catch (error) {
                console.log(error.message)
            }
        }
        fetch()
    }, [])

    async function trackprpduct(pr) {
        setcheck(pr)
        setproduct(null)
        if (pr == "new") {
            const res = await axios.get(`${import.meta.env}link/new`)
            setproduct(res.data)
        }
        else if (pr == "best") {
            const res = await axios.get(`${import.meta.env.VITE_API}link/products`)
            setproduct(res.data)
        }
    }
    return (
        <div className="min-h-screen">
            <div className="gap-2 flex sm:gap-5  justify-center mt-10">
                <button className={`  font-bold sm:text-2xl cursor-pointer transition-colors duration-200 ${check === "best" ? "text-gray-700 border-b-2 border-gray-700" : "text-green-700"}`} onClick={() => trackprpduct("best")}>Best sallers</button>
                <button className={` font-bold sm:text-2xl cursor-pointer transition-colors duration-200 ${check === "hot" ? "text-gray-700 border-b-2 border-gray-700" : "text-green-700"}`}>Hot Sales</button>
                <button className={` font-bold sm:text-2xl cursor-pointer transition-colors duration-200 ${check === "new" ? "text-gray-700 border-b-2 border-gray-700" : "text-green-700"}`} onClick={() => { trackprpduct("new") }}>New Arrivals</button>
            </div>
            <div className=" gap-2 sm:gap-6  flex flex-row flex-wrap mt-10 justify-center">
                {product && product.map((item, index) => {
                    return (
                        <div className="group  sm:w-72 mb-4" key={item._id || index}>
                            <div className="h-32 w-32 sm:h-72 sm:w-full bg-[#F3F2F8] overflow-hidden flex items-center justify-center rounded-md">
                                <img className=" h-28 w-28 sm:h-full sm:w-full object-cover" src={item.image} alt={item.name} />
                            </div>

                            {/* Name / Buttons */}
                            {/* Name / Buttons */}
                            <div className="relative my-1 w-full sm:h-7 sm:overflow-hidden">
                                {/* Name */}
                                <p className="font-serif text-gray-800 truncate text-sm sm:text-base sm:absolute sm:inset-0 sm:transition-all sm:duration-300 sm:ease-in-out sm:opacity-100 sm:translate-y-0 sm:group-hover:opacity-0 sm:group-hover:-translate-y-2">
                                    {item.name}
                                </p>

                                {/* Buttons */}
                                <div className="flex gap-1 mt-1 sm:mt-0 sm:absolute sm:inset-0 sm:gap-2 sm:transition-all sm:duration-300 sm:ease-in-out sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0">
                                    <button className="flex-1 bg-black text-white text-[10px] font-semibold py-1 rounded shadow-sm cursor-pointer hover:bg-gray-800 text-center transition-colors">
                                        + CART
                                    </button>
                                    <button className="flex-1 bg-emerald-600 text-white text-[10px] font-semibold py-1 rounded shadow-sm cursor-pointer hover:bg-emerald-700 text-center transition-colors">
                                        BUY NOW
                                    </button>
                                </div>
                            </div>

                            {/* Rating */}
                            <div className="flex text-amber-400 text-xl">
                                <span>★</span>
                                <span>★</span>
                                <span>★</span>
                                <span>★</span>
                                <span className="text-gray-300">★</span>
                            </div>

                            {/* Price */}
                            <p className="font-medium text-xl">${item.price}</p>
                        </div>
                    );
                })}
            </div>

        </div >


    )
}