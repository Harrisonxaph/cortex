const topics=[
 ['Start here','Choose lesson 001 and run one line at a time. Spend 10 minutes changing one number, then five minutes writing the example without looking. Lessons stay open in any order.'],
 ['Python workshop','A name refers to a value. Use = to bind it, == to compare it, and True or False for answers. A negative integer such as −2 lies below zero. A float such as 2.5 can hold fractions. Text goes in quotes.'],
 ['Containers','[2, 3] is a list. Read the first item with [0]. (2, 3) is a tuple with fixed entries. {"goals": 2} is a dictionary. Braces enclose a mapping, the colon pairs a key with its value and commas separate entries. Read it with ["goals"].'],
 ['Mathematics workshop','A vector is an ordered list of numbers. A matrix arranges them into rows and columns. A dot product multiplies matching entries and adds the results. For [2, 3] and [4, −1], compute 8 − 3 = 5.'],
 ['Probability and cross-entropy','A probability runs from 0 to 1. The natural log asks what power of e gives the input. For a single known class, cross-entropy is minus the log of its assigned probability. A probability of 1 costs 0, 0.5 costs about 0.693 and 0.1 costs about 2.303. Zero probability has unbounded cost. Use stable library losses on raw logits when required.'],
 ['Runtime guide','The early steps simulate small Python examples in JavaScript. Later workshops replay Python-generated snapshots. A recorded step can include a complete indented block. No Python interpreter is required to study these examples.'],
 ['Experiment guide','Lesson 004 edits a model. Lesson 006 trains a single weight. Lesson 015 compares optimisation methods. Lesson 020 trains a fresh network in a browser worker. Results from one lesson do not silently replace another model.'],
 ['Independent challenges','Write the example before opening hints. A draft is evidence of practice. A human reviewer can check a new implementation on hidden inputs and ask you to explain the first incorrect step. No automatic score certifies independence.']
]
for(const [title,body] of topics){
 const d=document.createElement('details')
 d.innerHTML='<summary></summary><p></p>'
 d.firstChild.textContent=title
 d.lastChild.textContent=body
 $('topics').append(d)
}
const categories=['Python','Mathematics','Neural engineering','PyTorch']
categories.forEach(c=>$('category').add(new Option(c,c)))
const kinds=['Mathematical calculation','Guided participation','Prediction','Assisted implementation','Independent implementation','Debugging','Independent explanation','Transfer','Multiple choice']
kinds.forEach(k=>$('kind').add(new Option(k,k)))
$('addEvidence').onclick=()=>{
 if(!$('notes').value.trim())return
 record($('category').value+' · '+$('kind').value+' · '+menu.selectedOptions[0].textContent,$('notes').value,false,$('noteStatus'),'Saved for review. No automatic credit.')
 $('notes').value=''
}
$('large').checked=state.large===true
$('large').onchange=()=>{
 state.large=$('large').checked
 document.body.classList.toggle('large',state.large)
 save()
}
$('large').onchange()
