function nxWorker(){
 self.onmessage=async e=>{
  let {lang,code,input}=e.data,log='',lines=input.split('\n'),write=v=>{log+=String(v);if(log.length>32000)throw Error('Output limit reached (32 KB).')};
  try{
   const py='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/',sql='https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/';
   if(lang==='Python'&&(e.data.tests||e.data.studio)){importScripts(e.data.cppURL)}else if(lang==='Python'){importScripts(py+'pyodide.js');self.py=await loadPyodide({indexURL:py,stdin:()=>lines.shift(),stdout:v=>write(v+'\n'),stderr:v=>write(v+'\n')})}
   if(lang==='SQL'){importScripts(sql+'sql-wasm.js');self.SQL=await initSqlJs({locateFile:n=>sql+n})}
   if(lang==='C++'){self.window={document:{}};importScripts(e.data.cppURL)}
   postMessage({ready:true});
   if(e.data.studio&&lang==='Python'){
    let sk=self.Sk
    sk.configure({__future__:sk.python3,output:write,inputfun:()=>{if(!lines.length)throw Error('Add another input line');return lines.shift()},read:n=>{if(sk.builtinFiles.files[n]===undefined)throw Error('Unsupported module: '+n);return sk.builtinFiles.files[n]}})
    await sk.misceval.asyncToPromise(()=>sk.importMainWithBody('<stdin>',false,code,true))
    postMessage({log});return
   }
   if(e.data.tests){
    if(lang==='Python'){
     const runtime=self.Sk;
     runtime.configure({__future__:runtime.python3,output:write,read:name=>{let src=runtime.builtinFiles.files[name];if(src===undefined)throw Error('Module unavailable: '+name);return src}});
     let answers=[];
     for(let test of e.data.tests){
      try{
       const mod=await runtime.misceval.asyncToPromise(()=>runtime.importMainWithBody('<stdin>',false,code,true));
       const result=await runtime.misceval.asyncToPromise(()=>runtime.misceval.callsimOrSuspend(mod.$d.solve,runtime.ffi.remapToPy(test)));
       const value=runtime.ffi.remapToJs(result);
       answers.push(result===runtime.builtin.none.none$?'null':typeof value==='number'&&!Number.isFinite(value)?String(value):JSON.stringify(value).slice(0,500))
      }catch(error){answers.push(String(error).slice(0,300))}
     }
     postMessage({answers});return
    }
    if(lang==='C++'){
     let answers=e.data.inputs.map(v=>{try{log='';let exit=self.window.JSCPP.run(code,v+'\n',{stdio:{write}});return exit?'Exit '+exit:log.trim().slice(0,500)}catch(err){return String(err).slice(0,200)}});
     postMessage({answers});return
    }

    let answers=e.data.tests.map(test=>{
     try{let fn=new Function('"use strict";\n'+code+'\nreturn solve;')();let value=fn(test);return value===undefined?'undefined':typeof value==='number'&&!Number.isFinite(value)?String(value):JSON.stringify(value).slice(0,500)}
     catch(err){return String(err).slice(0,150)}
    });postMessage({answers});return
   }
   if(lang==='JavaScript'){
    let c={log:(...v)=>write(v.map(a=>typeof a==='object'?JSON.stringify(a):String(a)).join(' ')+'\n')};
    await new Function('input','console','"use strict";return (async()=>{\n'+code+'\n})();')(input,c)
   }else if(lang==='Python'){await self.py.runPythonAsync(code)}
   else if(lang==='SQL'){
    let db=new SQL.Database();try{for(let table of db.exec(code)){write(table.columns.join(' | ')+'\n');for(let row of table.values)write(row.join(' | ')+'\n')}}finally{db.close()}
   }else{let exit=self.window.JSCPP.run(code,input,{stdio:{write}});if(exit)throw Error('Exit code '+exit)}
   postMessage({log})
  }catch(err){postMessage({error:String(err).slice(0,2000),log})}
 }
}
