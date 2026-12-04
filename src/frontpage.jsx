import { useState, useEffect } from "react";
import axios from "axios";
import { Search } from "lucide-react";

import { useNavigate } from "react-router-dom";
import { First } from "./heroes/first";



export function Front() {
    const [products, setproducts] = useState([]);
    const [quantity, setquantity] = useState({});
    
    const [cardform, showform] = useState(false);
    const [editdel, setdel] = useState(false);

    // AI states
    const [agent, setagent] = useState(false);
    const [promt, setpromt] = useState("");
    const [message, setmessages] = useState([]);
    const [think, setthink] = useState(false);

    const navigate = useNavigate();
   

    // =========================
    // AI ASSISTANT
    // =========================

    const agentsub = async () => {
        if (!promt.trim()) return;

        const currentPrompt = promt;

        setmessages((pre) => [
            ...pre,
            {
                role: "user",
                text: currentPrompt
            }
        ]);

        setthink(true);
        setpromt("");

        try {
            const response = await axios.post(
                "http://localhost:3000/link/aicalling",
                {
                    prompt: currentPrompt
                },
                {
                    withCredentials: true
                }
            );

            setmessages((pre) => [
                ...pre,
                {
                    role: "ai",
                    text: response.data,
                    image: response.data?.image
                }
            ]);
        } catch (error) {
            console.log(error);

            setmessages((pre) => [
                ...pre,
                {
                    role: "ai",
                    text: "Something went wrong"
                }
            ]);
        } finally {
            setthink(false);
        }
    };

    // =========================
    // GET PRODUCTS
    // =========================

    useEffect(() => {
        axios
            .get("http://localhost:3000/link/products")
            .then((res) => {
                setproducts(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);

    // =========================
    // QUANTITY
    // =========================

    const increasequantity = (item) => {
        setquantity((prev) => ({
            ...prev,
            [item]: (prev[item] || 1) + 1
        }));
    };

    const decrsequnaity = (item) => {
        setquantity((prev) => ({
            ...prev,
            [item]: prev[item] > 1
                ? prev[item] - 1
                : 1
        }));
    };

    // =========================
    // ADD TO CART
    // =========================

    

    // =========================
    // DELETE PRODUCT
    // =========================

   
    // =========================
    // ORDER
    // =========================

   
    // =========================
    // PAYMENT
    // =========================

    
    return (
        <div>

            <First />
        </div>

    )
}