function TimelineCard({ company, time, title, description, children}) {
    return (
        <div className={`
            flex flex-col rounded-2xl shadow-xl ring-1 ring-black/5 backdrop-blur-sm 
            backdrop-saturate-120 border-2 border-white/10 dark:shadow-blue-800/10 bg-white/5
            p-4 se:max-w-118 max-w-72
            `}
        >   
            {/* <div className="w-108 invisible"></div> */}
            <div className="font-bold text-primary-text text-[18px]">{time}</div>
            <div className="text-main-text text-[13px] tracking-tighter font-bold">
                {company}
            </div>
            <div className="italic text-gray-text text-[14px]">
                {title}
            </div>
            <div className="text-main-text text-[14px] pl-4 pt-2">
                {description}
            </div>
            {children}
        </div>
    );
}

export default TimelineCard;