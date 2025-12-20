import { TypeAnimation } from "react-type-animation";

function Content() {
  return (
    <div className={`bg-transparent mt-28`}>

      {/* background blur color */}
      <div className={`
        absolute top-0 -left-1/12 w-1/2 h-1/2
        rounded-full 
        blur-3xl opacity-20
        bg-sky-400
        dark:bg-sky-700
        z-0
        pointer-events-none
        inset-shadow
        `}
      />
      <div className="grid gap-20 ml-8 mr-8">
        
        <section className="grid grid-cols-6 w-full">

          <div className="flex flex-col items-center col-span-2 p-4 gap-2">
            <div style={{"box-shadow": "0px 0px 5px 1px #fff"}} className="p-1 max-w-36 aspect-square bg-white/50 rounded-full backdrop-blur-sm">
              <div className="overflow-hidden rounded-full">
                <img src="./rstdfisg.webp" alt="" className="scale-100 brightness-100 pointer-events-none"/>
              </div>
            </div>
            <div>
              logo
            </div>
            <div>
              link
            </div>
            <div>
              contact
            </div>
          </div>

          <div className="col-span-4 flex flex-col overflow-hidden gap-2">
            <p style={{ fontSize: "2em"}} className="text-primary-text p-1">Hi, My name is Yu MengZhe</p>
            <div className="p-1">
              <TypeAnimation
                sequence={[
                  "I am a software developer", // Types 'One's
                  1000, // Waits 1s
                  "I am a ...", // Deletes 'One' and types 'Two'
                  2000, // Waits 2s
                  "I am a Machine Learning developer", // Types 'Three' without deleting 'Two'
                  2000,
                  () => {
                    console.debug("Sequence completed");
                  },
                ]}
                wrapper="span"
                cursor={true}
                repeat={Infinity}
                style={{ fontSize: "2em", display: "inline-block" }}
                className="text-primary-text"
              />
              </div>
            <p>test</p>
          </div>
        </section>
        
        <section className="flex justify-center h-screen" id="Project">
          <div className="max-w-4xl w-full border-2 border-solid">Block 2</div>
        </section>

        <section className="flex justify-center h-screen" id="test">
        </section>


      </div>
    </div>
  );
}

export default Content;
