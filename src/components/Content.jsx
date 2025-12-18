import { TypeAnimation } from "react-type-animation";

function Content() {
  return (
    <div className={`
      w-full h-screen
      primary-background
      `}>

      <div className={`
        absolute top-0 -left-1/12 w-1/2 h-1/2
        rounded-full 
        blur-3xl opacity-20
        bg-sky-300
        dark:bg-sky-900
        z-10
        `}
      />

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


    </div>
  );
}

export default Content;
