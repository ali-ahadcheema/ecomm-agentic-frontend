export function Contact() {
    return (
        <div className="min-h-screen grid grid-cols-2 gap-10 px-10 py-10">

            <div className="flex flex-col gap-8">
                <p className="font-medium text-amber-600">Information</p>
                <h1 className="font-bold text-4xl">Contact Us</h1>
                <p className="text-gray-500">
                    As you might expect of a company that began as a high-end interiors contractor, we pay strict attention.
                </p>
                <h3 className="font-bold text-xl">America</h3>
                <p className="text-gray-500">
                    195 E Parker Square Dr, Parker, CO 801<br />
                    +43 982-314-0958
                </p>
                <h3 className="font-bold text-xl">France</h3>
                <p className="text-gray-500">
                    109 Avenue Léon, 63 Clermont-Ferrand<br />
                    +12 345-423-9893
                </p>
            </div>

            <div className="flex flex-col gap-4 mt-8">
                <div className="flex gap-5">
                    <input className="border border-gray-400 px-3 h-10 w-full" placeholder="Name" />
                    <input className="border border-gray-400 px-3 h-10 w-full" placeholder="Email" />
                </div>
                <textarea className="border border-gray-400 px-3 py-2 h-52 w-full" placeholder="Message" />
                <button className="bg-black cursor-pointer text-white font-bold h-10">Send message</button>
            </div>

        </div>
    )
}