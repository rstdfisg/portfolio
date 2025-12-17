import { TypeAnimation } from "react-type-animation";

function Content() {
  return (
    <div className="bg-blue-50 w-full h-screen">
      <p className="bg-transperant text-blue-100">main</p>
      <TypeAnimation
        sequence={[
          "My name is 87", // Types 'One's
          1000, // Waits 1s
          "My name is", // Deletes 'One' and types 'Two'
          2000, // Waits 2s
          "My name is YuHAO", // Types 'Three' without deleting 'Two'
          2000,
          () => {
            console.debug("Sequence completed");
          },
        ]}
        wrapper="span"
        cursor={true}
        repeat={0}
        style={{ fontSize: "2em", display: "inline-block" }}
        className="text-blue-300"
      />
    </div>
  );
}

export default Content;
