/* Go to lexical entry from Index page - and highlight it */

function go(a,b) 
{ 
    parent.theconc.location="../lexicon/" + a + ".htm#e" + b; 
    parent.theconc.fragHLload();
}
