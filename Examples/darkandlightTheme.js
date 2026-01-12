var bool=true;
var mode=document.getElementById("switch");
var change=()=>
{
    if(bool)
    {
        document.body.style.backgroundColor="wheat";
        mode.textContent="Off"
        bool=false;
    }
    else
    {
        document.body.style.backgroundColor="#000";
        mode.textContent="On"
        bool=true;
    }
}
