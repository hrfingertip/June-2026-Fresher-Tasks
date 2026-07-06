const count = 0;
function selectSeat(button)
{
    if(button.style.background=='green')
    {
        count++;
        button.style.background="";
    }
    else
    {
        button.style.background='green'
    }
}

function numberOfSeats()
{
    return count;
}

