import * as esbuild from "esbuild-wasm";
import { useEffect, useState } from "react";
import React from "react";

window.React = React;
const Living = () => {
  const [compiled, setCompiled] = useState(false);
  const getWasmLoaded = async () => {
    await esbuild.initialize({
      wasmURL: "https://unpkg.com/esbuild-wasm@0.27.1/esbuild.wasm",
    });
    const jsxCode = `function Welcome({ name, age }) {
  return (
    <div className="container">
      <h1>Hello, {name}!</h1>
      <p>You are {age} years old</p>
      {<p>Wow, that's a lot of clicks!</p>}
    </div>
  );
};window._loadedCmpt=Welcome`;
    const result = await esbuild.transform(jsxCode, {
      loader: "jsx",
      target: "es2015",
    });
    eval(result.code);
    setCompiled(true);
  };
  useEffect(() => {
    getWasmLoaded();
  }, []);
  return (
    <>
      {compiled
        ? (window as any)["_loadedCmpt"]?.({ name: "mika", age: "22" }) || "err"
        : "compiling"}
    </>
  );
};

export default Living;
