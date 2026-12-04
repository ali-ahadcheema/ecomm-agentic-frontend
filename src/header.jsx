import { Link, useNavigate } from "react-router-dom"
import { Search, Menu, X } from "lucide-react"
import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { useAuth } from "./context"

const currencies = ["USD", "EUR", "PKR"];

export function Header() {
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()
    const [menuOpen, setMenuOpen] = useState(false)          // mobile menu ke liye
    const [currencyOpen, setCurrencyOpen] = useState(false)  // currency dropdown ke liye
    const [currency, setCurrency] = useState("USD")

    const { user, logout } = useAuth()



    return (
        <>
            <div className="hidden sm:flex h-10 w-full  bg-black text-white justify-around items-center">
                <p>Free shipping, 30-day return or refund guarantee.</p>
                <div className="flex gap-6 items-center">
                    {user ? <button onClick={() => logout()} className="cursor-pointer">Log out</button> : <button onClick={() => navigate("/login")} className="cursor-pointer">Sign in</button>}
                    <p>FAQS</p>
                    <div className="relative inline-block">
                        <button onClick={() => setCurrencyOpen((o) => !o)} className="flex gap-2 items-center cursor-pointer"   >
                            {currency}
                            <ChevronDown className={`h-3 w-3 transition-transform ${currencyOpen ? "rotate-180" : ""}`} />
                        </button>

                        {currencyOpen && (
                            <div className="absolute left-0 mt-2 w-24 rounded border bg-white text-black shadow z-50">
                                {currencies.map((c) => (
                                    <button key={c} onClick={() => { setCurrency(c), setCurrencyOpen(false) }} className={`block w-full px-3 py-2 text-left hover:bg-gray-100 ${c === currency ? "font-semibold" : ""}`}  >
                                        {c}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>


            <div className="w-full bg-white text-black">
                <div className="h-[72px] flex justify-between md:justify-around items-center px-4">
                    <h1 className="text-xl sm:text-2xl font-bold  whitespace-nowrap">AVIAL FASHION</h1>

                    <div className="hidden md:flex gap-6 font-medium">
                        <Link to="/">HOME</Link>
                        <Link to="/shop">SHOP</Link>
                        <Link to="/contact">CONTACT</Link>
                        {user?.usertype === "admin" ? <Link to="/dashboard">DASHBOARD</Link> : <Link to="/orderhistory">ORDERS</Link>}
                    </div>

                    <div className="flex items-center gap-4">
                        <Search size={24} />
                        <button onClick={() => setOpen(true)} className="md:hidden cursor-pointer">
                            <Menu size={26} />
                        </button>
                    </div>
                </div>
            </div>


            <div onClick={() => setOpen(false)} className={`md:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ease-in-out ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`} />


            <div className={`md:hidden fixed top-0 left-0 h-full w-64 bg-white z-50 shadow-xl flex flex-col gap-2 px-6 py-6  transform transition-transform duration-300 ease-in-out ${open ? "translate-x-0" : "-translate-x-full"}`} >
                <button onClick={() => setOpen(false)} className="self-end cursor-pointer">
                    <X size={26} />
                </button>
                <Link to="/" onClick={() => setOpen(false)}>HOME</Link>
                <Link to="/shop" onClick={() => setOpen(false)}>SHOP</Link>
                <Link to="/contact" onClick={() => setOpen(false)}>CONTACT</Link>
                <Link to="/pages" onClick={() => setOpen(false)}>PAGES</Link>

                <div className="border-t mt-2  flex flex-row gap-4">
                    <button onClick={() => { navigate("/login"); setOpen(false) }} className="text-left cursor-pointer">
                        SIGN IN
                    </button>
                    <p>FAQS</p>
                </div>
                <p className="mt-8">Free shipping,30 day return or refund guarantee.</p>
            </div>
        </>
    )
}