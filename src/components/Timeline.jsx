import briefcase from "../assets/briefcase.svg"
import education from "../assets/education.svg"
import TimelineCard from "./TimelineCard";


function Timeline() {
    return (
        <div className="md:grid md:grid-cols-2 md:gap-2 flex flex-col gap-20 mt-1 justify-center">

            <div className="flex flex-col items-center gap-8">

                <div className="w-fit text-main-text flex flex-row gap-6">
                    <div className="flex flex-col justify-center">
                        <img src={briefcase} className="object-contain max-h-6 max-w-6 grayscale invert-20 dark:invert-100"/>
                    </div>
                    <p className="text-main-text text-2xl">Works</p>
                </div>

                <TimelineCard 
                    time={"2022 - 2025"}
                    title={"Senior AI/ML engineer"}
                    company={"Taiwan Semiconductor Manufacturing Company (TSMC) Hsinchu, Taiwan"}
                    description={
                        <ul className="list-disc list-outside">
                            <li>
                                Designed and implemented an end-to-end LLM pipeline covering data ingestion, retrieval integration, 
                                and custom prompt optimization, resulting in a 1.25× improvement in document and report summarization speed.
                            </li>
                            <li>
                                Pioneered physics-based AI modeling combined with hybrid optimization to address inverse design challenges in
                                1.4 nm semiconductor process development.
                            </li>
                        </ul>
                    }
                />

            
                <TimelineCard 
                    time={"2017 - 2019"}
                    title={"Undergraduate Teaching Assistant"}
                    company={"National Chung Hsing University | Taichung, Taiwan"}
                    description={`
                        Mentored 50+ students over two semesters in a computational physics course, covering programming fundamentals and
                        applying scientific computing algorithms to solve physical problems.
                        `}
                />

                <TimelineCard 
                    time={"2018"}
                    title={"Summer Course Counselor (Part time)"}
                    company={"Kaohsiung Municipal Hsin Chuang Senior High School | Kaohsiung, Taiwan"}
                    description={
                        <ul className="list-disc list-outside">
                            <li>
                                Provided optical simulation instruction and consulting for scholarship science competitions and college applications.
                            </li>
                            <li>
                                Instructed 30+ high school students in programming fundamentals and guided them in using Python to solve mathematical problems.
                            </li>
                        </ul>
                    }
                />
                
            </div>

            <div className="flex flex-col items-center gap-8">
                <div className="w-fit text-main-text flex flex-row gap-6 max-h-9">
                    <div className="flex flex-col justify-center">
                        <img src={education} className="max-w-7 max-h-7 grayscale invert-20 dark:invert-100"/>
                    </div>
                    <p className="text-main-text text-2xl">Educations</p>
                </div>
                
                <TimelineCard 
                    time={"2019 - 2021"}
                    title={"M.S. in ElectroPhysics"}
                    company={"National Chiao Tung University (NCTU) | Hsinchu, Taiwan "}
                    description={``}
                />

                <TimelineCard 
                    time={"2015 - 2019"}
                    title={"B.S. in Physics"}
                    company={"National Chung Hsing University (NCHU) | Taichung, Taiwan "}
                    description={``}
                />


            </div>
        </div>
    );
}

export default Timeline;