import { usePathname } from "next/navigation"

export default function NestedLayout({children} : {children:React.ReactNode}){
    const pathname = usePathname();

    return(
        <div className="p-4">
            <p>pathname: {pathname}</p>
            {children}
        </div>
    )
}