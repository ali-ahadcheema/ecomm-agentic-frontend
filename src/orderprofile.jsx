import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, PackageOpen } from "lucide-react";
import axios from "axios";
import { useAuth } from "./context";
import { useSearchParams } from "react-router-dom";

//const ORDERS_URL = "http://localhost:3000/link/myorders";


export function OrderHistory() {
    const navigate = useNavigate();
    const { user } = useAuth() || {};

    const [searchparam, setsearchparm] = useSearchParams()
    const [orders, setorders] = useState([]);
    const [loading, setloading] = useState(true);
    const [error, seterror] = useState("");
    const [filter, setfilter] = useState("all");


    const status = searchparam.get("status")
    const payment = searchparam.get("payment")

    /*const checkfilter = (key, value) => {
        const params = new URLSearchParams(searchparam)
        if (value) {
            params.set(key, value)
        } else {
            params.delete(key)
        }
        setsearchparm(params);
    }*/


    /* useEffect(() => {
         if (!user?._id) {
             setloading(false);
             return;
         }
 
          const fetchorders = async () => {
              try {
                  setloading(true);
                  seterror("");
  
                  let params = {}
                  if (status) {
                      params.status = status
                  }
                  if (payment) {
                      params.payment = payment
                  }
                  const res = await axios.get(ORDERS_URL, {
                      params,
                      withCredentials: true,
                  });
                  setorders(Array.isArray(res.data) ? res.data : []);
              } catch (err) {
                  if (err.response?.status === 401) {
                      navigate("/login");
                      return;
                  }
                  seterror(err.response?.data?.message || "Orders load nahi ho sakay");
              } finally {
                  setloading(false);
              }
          };
          fetchorders();
      }, [user?._id, status, payment]);*/


    // sirf design: jo filter laga ho wo kala dikhe
    const tab = (active) =>
        `px-5 py-1.5 rounded-full text-sm capitalize cursor-pointer transition-colors ${active
            ? "bg-black text-white"
            : "bg-[#F3F2EE] text-gray-700 hover:bg-gray-200"
        }`;

    useEffect(() => {
        async function fetch() {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API}link/myorders`, {
                    withCredentials: true
                })
                setorders(res.data)
                console.log("all ok in orders")
            }
            catch (error) {
                console.log(error.message)
            }
        }
        fetch()
    }, [])
    return (
        <div className="min-h-screen w-full max-w-4xl mx-auto px-4 py-6">

            {/* Filter buttons */}
            <div className="flex flex-wrap justify-center gap-3 pb-5 mb-6 border-b border-gray-200">
                <button className={tab(payment === "paid")} onClick={() => checkfilter("payment", "paid")}>paid</button>
                <button className={tab(payment === "failed")} onClick={() => checkfilter("payment", "failed")}>failed</button>
                <button className={tab(status === "processing")} onClick={() => checkfilter("status", "processing")}>processing</button>
                <button className={tab(status === "deliverd")} onClick={() => checkfilter("status", "deliverd")}>delieverd</button>
            </div>

            {/* Orders */}
            <div className="flex flex-col gap-5">
                {orders.map((order) => (
                    <div key={order._id} className="border border-gray-200 rounded-md overflow-hidden">

                        <div className="bg-[#F3F2EE] px-4 py-3 text-sm font-medium break-all">
                            orderId {order._id}
                        </div>

                        <div className="divide-y divide-gray-100">
                            {order.items.map((item) => (
                                <div key={item._id} className="flex items-center gap-4 p-4">
                                    <img
                                        src={item.image}
                                        alt=""
                                        className="h-20 w-20 shrink-0 object-cover rounded-md bg-[#F3F2F8]"
                                    />
                                    <div className="text-sm text-gray-600">
                                        <p>Qty: {item.quantity}</p>
                                        <p className="font-medium text-black">Price: ${item.price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-between items-center px-4 py-3 border-t border-gray-200">
                            <span className="text-sm text-gray-600">Total</span>
                            <span className="text-lg font-medium">${order.totalamount}</span>
                        </div>

                    </div>
                ))}
            </div>

        </div>
    );
}