import type React from "react";

export const BackLitKeyboard = () => {
  return (
    <div className="flex flex-col bg-neutral-800 px-5 py-5 rounded-lg text-xs gap-y-1.5 justify-between">
      <div className="flex gap-x-1.5">
        <EscKey />
        <Key text="f1" />
        <Key text="f2" />
        <Key text="f3" />
        <Key text="f4" />
        <Key text="f5" />
        <Key text="f6" />
        <Key text="f7" />
        <Key text="f8" />
        <Key text="f9" />
        <Key text="f10" />
        <Key text="F11" />
        <Key text="F12" />
        <Key>
          <Circle />
        </Key>
      </div>
      <div className="flex gap-x-1.5">
        <Key text="`" />
        <Key text="1" />
        <Key text="2" />
        <Key text="3" />
        <Key text="4" />
        <Key text="5" />
        <Key text="6" />
        <Key text="7" />
        <Key text="8" />
        <Key text="9" />
        <Key text="0" />
        <Key text="-" />
        <Key text="+" />
        <BackSpace />
      </div>

      <div className="flex gap-x-1.5">
        <Tab />
        <Key text="Q" />
        <Key text="W" />
        <Key text="E" />
        <Key text="R" />
        <Key text="T" />
        <Key text="Y" />
        <Key text="U" />
        <Key text="I" />
        <Key text="O" />
        <Key text="P" />
        <Key text="[" />
        <Key text="]" />
        <Key text="\\" />
      </div>
      <div className="flex gap-x-1.5">
        <CapLock />
        <Key text="A" />
        <Key text="S" />
        <Key text="D" />
        <Key text="F" />
        <Key text="G" />
        <Key text="H" />
        <Key text="J" />
        <Key text="K" />
        <Key text="L" />
        <Key text=";" />
        <Key text="'" />
        <Enter />
      </div>

      <div className="flex gap-x-1.5">
        <Shift />
        <Key text="Z" />
        <Key text="X" />
        <Key text="C" />
        <Key text="V" />
        <Key text="B" />
        <Key text="N" />
        <Key text="M" />
        <Key text="," />
        <Key text="." />
        <Key text="/" />
        <Shift />
      </div>

      <div className="flex gap-x-1.5">
        <Key text="Fn" />
        <Key text="Alt" />
        <Key text="Cmd" />
        <Ctrl />
        <SpaceBar />
        <Ctrl />
        <Key text="Alt" />
        <ArrowKey />
      </div>
    </div>
  );
};

export const Key = ({
  text,
  children,
}: {
  text?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div className="h-6 w-6 flex bg-neutral-950 items-center justify-center rounded-sm text-white text-xs p-5 shadow-md shadow-white/40 cursor-pointer transition-all scale-103 hover:scale-100 hover:shadow-white/10">
      {text && <p>{text}</p>}
      {children && <div>{children}</div>}
    </div>
  );
};

export const Key2 = ({
  text,
  children,
}: {
  text?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div className="h-6 w-6 flex bg-neutral-950 items-center justify-center rounded-sm text-white text-xs p-5 shadow-md shadow-white/40 cursor-pointer transition-all scale-103 hover:scale-100 hover:shadow-neutral-800">
      {text && <p>{text}</p>}
      {children && <div>{children}</div>}
    </div>
  );
};

const Circle = () => {
  return (
    <div className="w-5 h-5 border-white/20 border-b rounded-full bg-black"></div>
  );
};

const EscKey = () => {
  return (
    <div className="h-6 w-16 flex items-center justify-center rounded-sm text-white text-xs bg-neutral-900 p-5 shadow-md shadow-white/40 cursor-pointer transition-all scale-103 hover:scale-100 hover:shadow-neutral-800">
      <p>Esc</p>
    </div>
  );
};

const BackSpace = () => {
  return (
    <div className="relative h-6 bg-neutral-900 w-16 flex items-center justify-center rounded-sm text-white text-xs p-5 shadow-md shadow-white/40 cursor-pointer transition-all scale-103 hover:scale-100 hover:shadow-neutral-800">
      <p className="absolute bottom-1 right-1">delete</p>
    </div>
  );
};

const Tab = () => {
  return (
    <div className="relative h-6 w-16 flex items-center justify-center rounded-sm text-white text-xs bg-neutral-900 p-5 shadow-md shadow-white/40 cursor-pointer transition-all scale-103 hover:scale-100 hover:shadow-neutral-800">
      <p className="absolute bottom-1 right-1">Tab</p>
    </div>
  );
};

const CapLock = () => {
  return (
    <div className="relative bg-neutral-900 h-6 w-18 flex items-center justify-center rounded-sm text-white text-xs p-5 shadow-md shadow-white/40 cursor-pointer transition-all scale-103 hover:scale-100 hover:shadow-neutral-800">
      <p className="absolute bottom-1 right-1">CapsLk</p>
    </div>
  );
};

const Enter = () => {
  return (
    <div className="relative h-6 w-19 flex items-center justify-center rounded-sm bg-neutral-900 text-white text-xs p-5 shadow-md shadow-white/40 cursor-pointer transition-all scale-103 hover:scale-100 hover:shadow-neutral-800">
      <p className="absolute bottom-1 right-1">Enter</p>
    </div>
  );
};

const Shift = () => {
  return (
    <div className="relative h-6 w-24 flex items-center justify-center rounded-sm text-white text-xs bg-neutral-900 p-5 shadow-md shadow-white/40 cursor-pointer transition-all scale-103 hover:scale-100 hover:shadow-white/10">
      <p className="absolute bottom-0 right-1">Shift</p>
    </div>
  );
};

export const Ctrl = () => {
  return (
    <div className="flex bg-neutral-900 items-center justify-center rounded-sm text-white text-xs shadow-md shadow-white/40 cursor-pointer transition-all scale-103 hover:scale-100 hover:shadow-white/10">
      <div className="h-6 w-12 flex flex-col justify-center items-center">
        <div className="w-full flex justify-end px-1">X</div>
        <div>ctlr</div>
      </div>
    </div>
  );
};

const ArrowKey = () => {
  return (
    <div className="flex px-1 flex-col justify-between gap-y-1 items-center text-xs">
      <div>
        <div className="relative bg-black h-4.5 w-9 flex items-center justify-center rounded-sm text-white shadow-md shadow-white/40 cursor-pointer transition-transform scale-103 hover:scale-100 hover:shadow-white/10">
          <p>^</p>
        </div>
      </div>
      <div className="flex justify-around gap-x-2">
        <div className="relative h-4.5 w-9 bg-black flex items-center justify-center rounded-sm text-white shadow-md shadow-white/40 cursor-pointer transition-transform scale-103 hover:scale-100 hover:shadow-white/10">
          <p>^</p>
        </div>
        <div className="relative h-4.5 w-9 bg-black flex items-center justify-center rounded-sm text-white shadow-md shadow-white/40 cursor-pointer transition-transform scale-103 hover:scale-100 hover:shadow-white/10">
          <p>^</p>
        </div>
        <div className="relative h-4.5 w-9 bg-black flex items-center justify-center rounded-sm text-white shadow-md shadow-white/40 cursor-pointer transition-all scale-103 hover:scale-100 hover:shadow-white/10">
          <p>^</p>
        </div>
      </div>
    </div>
  );
};

const SpaceBar = () => {
  return (
    <div className="relative h-6 w-56 flex items-center justify-center rounded-sm bg-neutral-900 text-white text-xs p-5 shadow-md shadow-white/40 cursor-pointer transition-all scale-103 hover:scale-100 hover:shadow-white/10"></div>
  );
};
