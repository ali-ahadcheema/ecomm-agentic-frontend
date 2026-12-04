import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { Sparkles, X, Send } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";



export function AI() {

    const [input, setinput] = useState("");
    const [text, settext] = useState("")
    const [open, setopen] = useState(false)
    const [loading, setloading] = useState(false)


    async function send() {
        try {
            setloading(true)
            const respo = await axios.post(`${import.meta.env.VITE_API}/link/aicalling`, {
                prompt: input
            }, {
                withCredentials: true
            })
            console.log("all ok in ai")
            settext(respo.data)
            setinput("")
        }
        catch (error) {
            console.log(error.message)
        }
        finally {
            setloading(false)
        }
    }

    async function answer(accept) {
        try {
            if (accept) {
                const res = await axios.post(
                    `${import.meta.env.VITE_API}link/aiconfirm}`,
                    { confirmId: text.confirm.id, accept },
                    { withCredentials: true }
                );
                settext(res.data);
            }
            else {
                settext("ok how can i help you")
            }
        }
        catch (error) {
            console.log(error.message)
        }

    }


    return (
        <>

            <button onClick={() => setopen(true)} aria-label="Open AI chat"
                className="fixed bottom-4 right-4 z-40 h-9 w-9 rounded-full bg-black text-white flex items-center justify-center shadow-md cursor-pointer hover:bg-gray-800 transition-colors" >
                <Sparkles className="h-4 w-4" />
            </button>


            <aside className={`fixed top-0 right-0 z-50 h-full w-full sm:w-96 bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${open ? "translate-x-0" : "translate-x-full"
                }`}
            >

                <div className="flex items-center justify-between px-4 py-3 bg-[#F3F2EE] border-b border-gray-200">
                    <h2 className="font-bold">AI Assistant</h2>
                    <button
                        onClick={() => { setopen(false), settext(""), setinput("") }}
                        aria-label="Close"
                        className="p-1 rounded hover:bg-gray-200 cursor-pointer"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4">
                    {loading && <p className="text-gray-500 animate-pulse">thinking...</p>}
                    {text?.text && (
                        <div className="bg-emerald-700 text-white px-3 py-2 rounded-lg text-sm overflow-x-auto">
                            <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                components={{
                                    img: ({ src, alt }) => (
                                        <img src={src} alt={alt} className="h-16 w-16 object-cover rounded" />
                                    ),
                                }}
                            >
                                {text.text}
                            </ReactMarkdown>
                        </div>

                    )}
                    {text?.confirm && (
                        <div className="mt-3 flex gap-2">
                            <button onClick={() => answer(true)} className="bg-emerald-600 text-white px-3 py-1 rounded">yes</button>
                            <button onClick={() => answer(false)} className="border px-3 py-1 rounded">no</button>
                        </div>
                    )}

                </div>


                <div className="flex items-center gap-2 p-3 border-t border-gray-200">
                    <input
                        value={input}
                        onChange={(e) => setinput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && send()}
                        placeholder="Write a message..."
                        className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-black"
                    />
                    <button
                        onClick={send}
                        disabled={loading || !input.trim()}
                        aria-label="Send"
                        className="h-10 w-10 flex items-center justify-center rounded-md bg-emerald-600 text-white cursor-pointer hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Send className="h-4 w-4" />
                    </button>
                </div>
            </aside>
        </>
    );
}