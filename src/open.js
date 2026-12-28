/* Lodash 4.18.1 notice (included in the JSCPP bundle)
Copyright OpenJS Foundation and other contributors <https://openjsf.org/>

Based on Underscore.js, copyright Jeremy Ashkenas,
DocumentCloud and Investigative Reporters & Editors <http://underscorejs.org/>

This software consists of voluntary contributions made by many
individuals. For exact contribution history, see the revision history
available at https://github.com/lodash/lodash

The following license applies to all parts of this software except as
documented below:

====

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

====

Copyright and related rights for sample code are waived via CC0. Sample
code is defined as all source code displayed within the prose of the
documentation.

CC0: http://creativecommons.org/publicdomain/zero/1.0/

====

Files located in the node_modules and vendor directories are externally
maintained libraries used by this software which have their own
licenses; we recommend you read them, as their terms may differ from the
terms above.
*/
/* Original AXIOM software only. Dependencies and images retain their own terms.
The MIT License (MIT)

Copyright (c) 2026 VIKNESHRAJD and AXIOM contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Webb images CC BY 4.0 unless otherwise indicated. https://esawebb.org/copyright/
# Real imagery — source and credit

All referenced photographs are genuine processed near-infrared telescope observations, not AI generated. Their colours represent measured infrared bands mapped into visible colours. Source pages link to the usage conditions and original downloads.

| Asset | Native image dimensions | Source / credit |
|---|---|---|
| Cosmic Cliffs | 14575 × 8441 | https://esawebb.org/images/weic2205a/ — NASA, ESA, CSA, and STScI |
| Pillars of Creation | 8423 × 14589 | https://esawebb.org/images/weic2216b/ — NASA, ESA, CSA, STScI; J. DePasquale, A. Koekemoer, A. Pagan (STScI). |
| Webb’s First Deep Field | 4537 × 4630 | https://esawebb.org/images/weic2209a/ — NASA, ESA, CSA, and STScI |

Usage policy: https://esawebb.org/copyright/ . Retain credits and do not imply endorsement. The three standard JPEGs are embedded in index.html. Original resolution requires separate assets or network access.

*/
function recordOpen(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}
function storageAlertOpen() {
  if (document.getElementById('storageOpen')) return
  const warning = document.createElement('div')
  warning.id = 'storageOpen'
  warning.setAttribute('role','alert')
  warning.textContent = 'Some changes may not save. Check site storage and back up your progress before clearing data. '
  const close = document.createElement('button')
  close.textContent = 'Dismiss'
  close.onclick = () => warning.remove()
  warning.append(close)
  document.body.append(warning)
}
// A bare URL is the Home screen; explicit deep links keep their destinations.
function routePath480(hash){return String(hash||"").replace(/^#\/?/,"")||"home"}
let announcedRoute433 = null
function announceOpen() {
  const title = document.querySelector('#app h1')?.textContent || 'Workspace'
  document.querySelector('#routeOpen').textContent = title
  document.title = title + ' · AXIOM V5.1.0'
  document.querySelectorAll('#app button[title]:empty').forEach(b=>b.setAttribute('aria-label',b.title))
  const route=routePath480(location.hash)
  document.querySelectorAll('nav button[data-go]').forEach(b=>{
    if(b.dataset.go===route)b.setAttribute('aria-current','page')
    else b.removeAttribute('aria-current')
  })
  const heading=document.querySelector('#app h1')
  if(heading){
    heading.setAttribute('tabindex','-1')
    if(announcedRoute433!==null&&announcedRoute433!==route)heading.focus({preventScroll:true})
  }
  announcedRoute433=route
}

// Derive the table from the exact same simulated means and margin as the canvas.
// Keep the summary node mounted to preserve focus when a slider changes.
function intervalTableOpen(work, mode, result) {
  const panel = work.querySelector('#intervalOpen')
  panel.hidden = mode !== 2
  if (panel.hidden) return
  const rows = result.data.map(({mean,hit},i) => {
    const cells = [mean-result.margin,mean,mean+result.margin]
      .map(n=>'<td>'+n.toFixed(4)+'</td>').join('')
    return '<tr><th scope="row">'+(i+1)+'</th>'+cells+
      '<td>'+(hit?'Yes':'No')+'</td></tr>'
  })
  panel.querySelector('tbody').innerHTML = rows.join('')
}
