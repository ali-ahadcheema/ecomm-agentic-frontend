import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";

const TABS = [
    { key: "needship", label: "Needs Shipping" },
    { key: "shipped", label: "Shipped" },
    { key: "unpaid", label: "Unpaid" },
];

export function Dashboard() {
    const [order, setorder] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchparam, setparams] = useSearchParams();
    const [showadd, setshowadd] = useState(false)
    const [product, setproduct] = useState({
        name: "",
        price: "",
        description: "",
        type: "",
        stock: "",
        image: ""
    })

    const handelproduct = (e) => {
        setproduct({ ...product, [e.target.name]: e.target.value })
    }

    const handelimage = (e) => {
        setproduct({ ...product, image: e.target.files[0] })
    }

    const addproduct = async () => {
        try {
            const formData = new FormData();
            formData.append("name", product.name);
            formData.append("price", product.price);
            formData.append("type", product.type); // Pehle yahan product.price tha, usay theek kar diya hai
            formData.append("description", product.description);
            formData.append("stock", product.stock);
            formData.append("image", product.image); // Ye aapka File object hai jo handelimage se aaya

            const res = await axios.post(`${import.meta.env.VITE_API}link/add`, formData, {
                withCredentials: true,
            });

            console.log("all ok product is add");
            console.log(res.data);
            alert("product is add");

            // Form reset aur modal band karne ke liye:
            setproduct({
                name: "",
                price: "",
                description: "",
                type: "",
                stock: "",
                image: ""
            });
            setshowadd(false);
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };


    const shipping = searchparam.get("tab") || "needship";

    const fetching = async () => {
        setLoading(true);
        let url = `${import.meta.env.VITE_API}link/orders/admin`;
        if (shipping === "needship") {
            url += "?status=processing&payment=paid";
        } else if (shipping === "shipped") {
            url += "?status=shipped";
        } else if (shipping === "unpaid") {
            url += "?payment=unpaid";
        }
        try {
            const response = await axios.get(url, { withCredentials: true });
            setorder(response.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetching();
    }, [shipping]);

    const changestaus = async (orderid) => {
        try {
            const res = await axios.put(
                `${import.meta.env.VITE_API}link/admin/ship"`,
                { id: orderid },
                { withCredentials: true }
            );
            console.log(res?.data?.user?.email);
            fetching();
        } catch (error) {
            console.log(error.message);
            console.log(error.response?.data)
        }
    };

    return (
        <div className="min-h-screen w-full bg-stone-50 text-stone-900">
            <div className="mx-auto max-w-3xl px-6 py-10">
                <header className="mb-8 flex items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">Orders</h1>
                        <p className="mt-1 text-sm text-stone-500">
                            Review payment status and move orders through fulfillment.
                        </p>
                    </div>

                    <Link
                        to="/"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-4 w-4"
                        >
                            <path d="M3 10.5 12 3l9 7.5" />
                            <path d="M5 9.5V21h14V9.5" />
                        </svg>
                        Home
                    </Link>
                    <div className="flex shrink-0 items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setshowadd(true)}
                            className="inline-flex items-center gap-1.5 rounded-md bg-stone-900 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-stone-700"
                        >
                            + Add product
                        </button>

                        <Link
                            to="/"
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900"
                        >
                            {/* aap ka purana svg aur "Home" yahin rahega */}
                        </Link>
                    </div>
                </header>

                <nav className="mb-6 flex gap-1 border-b border-stone-200">
                    {TABS.map((t) => {
                        const active = shipping === t.key;
                        return (
                            <button
                                key={t.key}
                                onClick={() => setparams({ tab: t.key })}
                                className={`relative px-4 py-2.5 text-sm font-medium transition-colors ${active
                                    ? "text-stone-900"
                                    : "text-stone-400 hover:text-stone-600"
                                    }`}
                            >
                                {t.label}
                                {active && (
                                    <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-stone-900" />
                                )}
                            </button>
                        );
                    })}

                </nav>

                {loading ? (
                    <div className="flex flex-col gap-3">
                        {[0, 1, 2].map((i) => (
                            <div
                                key={i}
                                className="h-20 animate-pulse rounded-lg border border-stone-200 bg-white"
                            />
                        ))}
                    </div>
                ) : Array.isArray(order) && order.length > 0 ? (
                    <ul className="flex flex-col gap-3">
                        {order.map((item) => {
                            const canShip =
                                item.payment === "paid" && item.status === "processing";
                            return (
                                <li
                                    key={item._id}
                                    className="flex items-center justify-between gap-4 rounded-lg border border-stone-200 bg-white px-5 py-4"
                                >
                                    <div className="flex items-center gap-6">
                                        <div>
                                            <p className="text-xs uppercase tracking-wide text-stone-400">
                                                Amount
                                            </p>
                                            {item.items.map((it) => (
                                                <p className="font-medium text-gray-600">{it.name}</p>
                                            ))}
                                            <p className="mt-0.5 font-medium ">
                                                ${item.totalamount}
                                            </p>
                                        </div>

                                        <span
                                            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${item.payment === "paid"
                                                ? "bg-emerald-50 text-emerald-700"
                                                : "bg-amber-50 text-amber-700"
                                                }`}
                                        >
                                            {item.payment}
                                        </span>

                                        <span
                                            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${item.status === "shipped"
                                                ? "bg-blue-50 text-blue-700"
                                                : "bg-stone-100 text-stone-600"
                                                }`}
                                        >
                                            {item.status}
                                        </span>
                                    </div>

                                    {canShip ? (
                                        <button
                                            type="button"
                                            onClick={() => changestaus(item._id)}
                                            className="shrink-0 rounded-md bg-stone-900 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-stone-700"
                                        >
                                            Mark as shipped
                                        </button>
                                    ) : null}
                                </li>
                            );
                        })}
                    </ul>
                ) : (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-stone-300 py-16 text-center">
                        <p className="text-sm font-medium text-stone-600">
                            No orders here
                        </p>
                        <p className="mt-1 text-sm text-stone-400">
                            Orders matching this tab will show up here.
                        </p>
                    </div>
                )}
            </div>
            {showadd && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-semibold tracking-tight">Add product</h2>
                            <button
                                type="button"
                                onClick={() => setshowadd(false)}
                                className="rounded p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
                                aria-label="Close"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="flex flex-col gap-3">
                            <input
                                type="text"
                                name="name"
                                value={product.name}
                                onChange={handelproduct}
                                placeholder="Product name"
                                className="rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-stone-900"
                            />

                            <div className="flex gap-3">
                                <input
                                    type="number"
                                    name="price"
                                    value={product.price}
                                    onChange={handelproduct}
                                    placeholder="Price"
                                    className="w-1/2 rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-stone-900"
                                />
                                <input
                                    type="number"
                                    name="stock"
                                    value={product.stock}
                                    onChange={handelproduct}
                                    placeholder="Stock"
                                    className="w-1/2 rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-stone-900"
                                />
                            </div>

                            <select
                                name="type"
                                value={product.type}
                                onChange={handelproduct}
                                defaultValue=""
                                className="rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-stone-900"
                            >
                                <option value="" disabled>Category</option>
                                <option value="men">Men</option>
                                <option value="women">Women</option>
                                <option value="kid">Kids</option>
                            </select>

                            <textarea
                                name="description"
                                value={product.description}
                                onChange={handelproduct}
                                rows={3}
                                placeholder="Description"
                                className="resize-none rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-stone-900"
                            />

                            <input
                                type="file"
                                name="image"
                                onChange={handelimage}
                                accept="image/*"
                                className="text-sm text-stone-600 file:mr-3 file:rounded-md file:border-0 file:bg-stone-100 file:px-3 file:py-2 file:text-sm file:font-medium file:text-stone-700 hover:file:bg-stone-200"
                            />
                        </div>

                        <div className="mt-5 flex justify-end gap-2">
                            <button
                                type="button"
                                onClick={() => setshowadd(false)}
                                className="rounded-md border border-stone-200 px-3.5 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={() => addproduct()}
                                className="rounded-md bg-stone-900 px-3.5 py-2 text-sm font-medium text-white hover:bg-stone-700"
                            >
                                Save product
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}