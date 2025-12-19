import { TypeAnimation } from "react-type-animation";

function Content() {
  return (
    <div className={`bg-transparent`}>

      {/* background blur color */}
      <div className={`
        absolute top-0 -left-1/12 w-1/2 h-1/2
        rounded-full 
        blur-3xl opacity-20
        bg-sky-300
        dark:bg-sky-700
        z-0
        pointer-events-none
        inset-shadow
        `}
      />
      <div className="grid gap-16">
        <section className="flex justify-center min-h-1/2 pt-32 p-16 h-128">
          <div className="w-full flex">
          <div className="max-w-4xl w-92 overflow-hidden">
            <img src="./rstdfisg.webp" alt="" className="scale-200 brightness-70 contrast-70"/>
          </div>
            <TypeAnimation
              sequence={[
                "My name is 87", // Types 'One's
                1000, // Waits 1s
                "My name is", // Deletes 'One' and types 'Two'
                2000, // Waits 2s
                "My name is YuHao", // Types 'Three' without deleting 'Two'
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
            <p>test</p>
          </div>
        </section>
        
        <section className="flex justify-center h-screen" id="Project">
          <div className="max-w-4xl w-full">Block 2</div>
        </section>
        <section className="flex justify-center h-screen" id="test">
        </section>
      </div>
    </div>
  );
}

export default Content;
