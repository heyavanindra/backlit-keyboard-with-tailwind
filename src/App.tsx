import { BackLitKeyboard} from "./components/backlist-keyboard";

const App = () => {
  return <div className="flex flex-col gap-y-3 justify-center items-center bg-neutral-900 h-screen w-full">
    <h1 className="text-2xl text-white font-semibold text-shadow-sm text-shadow-gray-800">This keyboard is build with tailwind css</h1>
    <BackLitKeyboard></BackLitKeyboard>
    {/* <Key></Key> */}
    {/* <Key></Key> */}
  </div>;
};
export default App;
 