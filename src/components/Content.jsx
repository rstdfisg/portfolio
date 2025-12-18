import { TypeAnimation } from "react-type-animation";

function Content() {
  return (
    <div className={`
      w-full h-screen
      primary-background
      flex flex-col
      `}>

      {/* background blur color */}
      <div className={`
        absolute top-0 -left-1/12 w-1/2 h-1/2
        rounded-full 
        blur-3xl opacity-20
        bg-sky-300
        dark:bg-sky-700
        z-10
        `}
      />
      <div className="grid gap-32">
        <section className="flex justify-center min-h-1/2 pt-32 p-16 h-screen">
          <div className="w-full flex">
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
              repeat={0}
              style={{ fontSize: "2em", display: "inline-block" }}
              className="text-primary-text"
            />
            <p>test</p>
          </div>

        </section>
        
        <section className="flex justify-center h-screen" id="section2">
          <div className="max-w-4xl w-full">Block 2</div>
        </section>
        <section className="flex justify-center h-screen" id="section3">
          <div className="max-w-4xl w-full">Block 3</div>
        </section>
      </div>


    </div>
  );
}

export default Content;
