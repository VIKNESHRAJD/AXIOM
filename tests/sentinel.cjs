const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto')
const src=fs.readFileSync('assets/embedded/jscpp.js','utf8')
assert.equal(crypto.createHash('sha256').update(src).digest('hex'),'d6b7a8874f4050e756e0821de0ace9790d66a92fafa421b89914521decb2f135')
assert(!src.includes('VERSION="4.17.20"'))
const begin='361:[function(require,module,exports){\n',end='\n},{}],362:[function(e,n,r){'
const moduleCode=src.slice(src.indexOf(begin)+begin.length,src.indexOf(end))
const mod={exports:{}},sandbox={module:mod,exports:mod.exports}
vm.runInNewContext(moduleCode,sandbox)
assert.equal(mod.exports.VERSION,'4.18.1')
assert.deepEqual(Array.from(mod.exports.uniq([3,3,1])),[3,1])
const context={window:{document:{}},console,setTimeout,clearTimeout};context.self=context;vm.createContext(context);vm.runInContext(src,context)
const cpp=context.window.JSCPP
for(const [body,input,expected] of [
 ['int n; cin >> n; int sum=0; for(int i=1;i<=n;i++) sum+=i; cout << sum << endl;','5','15'],
 ['int n; cin >> n; int p=1; for(int i=1;i<=n;i++) p*=i; cout << p << endl;','6','720'],
 ['int n; cin >> n; int a=0,b=1; for(int i=0;i<n;i++){int t=a+b;a=b;b=t;} cout << a << endl;','8','21'],
 ['int x; cin >> x; cout << x*x << endl;','-7','49']
]){
 let output=''
 assert.equal(cpp.run('#include <iostream>\nusing namespace std;\nint main(){'+body+'return 0;}\n',input+'\n',{stdio:{write:v=>output+=v}}),0)
 assert.equal(output.trim(),expected)
}
const s=fs.readFileSync('src/compiler.js','utf8')
const policy=Function(s.slice(s.indexOf('function runtimePolicy432('),s.indexOf('function nxForge('))+';return runtimePolicy432')()
for(const [lang,offline] of [['C++',false],['Python',true],['JavaScript',false]]) {
 assert(policy(lang,offline).includes("connect-src 'none'"))
 assert(!policy(lang,offline).includes('https://'))
}
assert(policy('Python',false).includes('pyodide/v0.27.7/full/'))
assert(policy('SQL',false).includes('sql.js@1.13.0/dist/'))
assert(s.includes("target.setAttribute('sandbox','allow-scripts')"))
console.log('SENTINEL: upstream Lodash module identity, four native interpreter exercises, offline/online CSP policy passed')
