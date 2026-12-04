import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";
import { useAuth } from "./context";

const CARD_ELEMENT_OPTIONS = {
    style: {
        base: {
            color: "#201D18",
            fontFamily: "Inter, sans-serif",
            fontSize: "16px",
            "::placeholder": { color: "#8A8375" },
        },
        invalid: { color: "#B23A2E", iconColor: "#B23A2E" },
    },
};

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const stripe = useStripe();
    const elements = useElements();

    const [product, setproduct] = useState(null);
    const [pageloading, setpageloading] = useState(true);
    const [qty, setqty] = useState(1);
    const [secret, setsecret] = useState(null);
    const [showform, setshowform] = useState(false);
    const [paying, setpaying] = useState(false);
    const [error, seterror] = useState("");

    // product fetch
    useEffect(() => {
        const fetchproduct = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API}link/prdetail/${id}`);
                setproduct(res.data);
            } catch (err) {
                console.log(err.message);
            } finally {
                setpageloading(false);
            }
        };
        fetchproduct();
    }, [id]);

    const addcart = async () => {
        if (!user) return navigate("/login");
        try {
            await axios.post(
                `${import.meta.env.VITE_API}link/addcart`,
                { userId: user._id, productId: id, quantity: qty },
                { withCredentials: true }
            );
            alert("Item cart mein add ho gaya");
        } catch (err) {
            console.log(err.message);
        }
    };

    const order = async () => {
        if (!user) return navigate("/login");
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API}link/addorder`,
                { userId: user._id, productId: id, quantity: qty },
                { withCredentials: true }
            );

            const stripepayment = await axios.post(
                `${import.meta.env.VITE_API}link/payment/create`,
                { orderId: response.data._id },
                { withCredentials: true }
            );

            setsecret(stripepayment.data.clientSecret || stripepayment.data.clientsecret);
            setshowform(true);
        } catch (err) {
            console.log(err.message);
        }
    };

    const paynow = async (e) => {
        e.preventDefault();
        if (!stripe || !elements || !secret) return;

        setpaying(true);
        seterror("");
        try {
            const result = await stripe.confirmCardPayment(secret, {
                payment_method: { card: elements.getElement(CardElement) },
            });

            if (result.error) {
                seterror(result.error.message);
            } else if (result.paymentIntent.status === "succeeded") {
                alert("Payment successful!");
                setshowform(false);
                setsecret(null);
                navigate("/shop");
            }
        } catch (err) {
            seterror(err.message);
        } finally {
            setpaying(false);
        }
    };

    if (pageloading) return <p className="p-10">Loading...</p>;
    if (!product) return <p className="p-10">Product nahi mila</p>;

    return (
        <div className="max-w-5xl mx-auto p-6">
            <button onClick={() => navigate(-1)} className="mb-4 text-sm underline">
                ← Back
            </button>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Image */}
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full rounded-xl object-cover"
                />

                {/* Details */}
                <div>
                    <h1 className="text-3xl font-semibold">{product.name}</h1>
                    <p className="text-2xl mt-2">${product.price}</p>

                    {product.type && (
                        <p className="text-sm text-gray-500 mt-1">Category: {product.type}</p>
                    )}

                    <p className="mt-4 text-gray-700">{product.description}</p>

                    {/* Quantity */}
                    <div className="flex items-center gap-3 mt-6">
                        <span>Quantity:</span>
                        <button
                            onClick={() => setqty((q) => Math.max(1, q - 1))}
                            className="w-8 h-8 border rounded"
                        >
                            -
                        </button>
                        <span>{qty}</span>
                        <button
                            onClick={() => setqty((q) => q + 1)}
                            className="w-8 h-8 border rounded"
                        >
                            +
                        </button>
                    </div>

                    <p className="mt-4 font-medium">Total: ${(product.price * qty).toFixed(2)}</p>

                    {/* Buttons */}
                    <div className="flex gap-3 mt-6">
                        <button
                            onClick={() => addcart(id._id)}
                            className="flex-1 border border-black rounded-md py-3"
                        >
                            Add to Cart
                        </button>
                        <button
                            onClick={() => order(id._id)}
                            className="flex-1 bg-black text-white rounded-md py-3"
                        >
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Card form modal */}
            {showform && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <form
                        onSubmit={paynow}
                        className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg"
                    >
                        <h2 className="text-xl font-semibold mb-1">Card Details</h2>
                        <p className="text-sm text-gray-500 mb-4">
                            {product.name} × {qty} = ${(product.price * qty).toFixed(2)}
                        </p>

                        <div className="border rounded-md p-3 mb-3">
                            <CardElement options={CARD_ELEMENT_OPTIONS} />
                        </div>

                        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={() => { setshowform(false); setsecret(null); }}
                                className="flex-1 border rounded-md py-2"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={!stripe || paying}
                                className="flex-1 bg-black text-white rounded-md py-2 disabled:opacity-50"
                            >
                                {paying ? "Processing..." : "Pay Now"}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}