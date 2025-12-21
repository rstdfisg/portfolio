function LogoCard({ children }) {
    return (
            <div className={`
            flex flex-col justify-between items-center gap-0 w-28 p-2 rounded-2xl shadow-xl ring-1 ring-black/5 backdrop-blur-sm
            backdrop-saturate-120
            border-2 border-white/10 
            dark:shadow-blue-800/10
            bg-white/5`}>
                    {children}
        </div>
    );
}

export default LogoCard;