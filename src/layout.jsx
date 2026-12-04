import { Outlet } from "react-router-dom";
import { Header } from "./header";
import { Botom } from "./botom";

export function Layout() {
    return (
        <>
            <Header />
            <Outlet />
            <Botom />
        </>
    )
}