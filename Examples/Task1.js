var day=prompt("Enter the Day: ")
//var days=day.toLowerCase();
switch(day.toLowerCase())
{
    case "monday":
        console.log("Day-1");
    break;

    case "tuesday":
        console.log("Day-2");
    break;

    case "wednesday":
        console.log("Day-3");
    break;

    case "thursday":
        console.log("Day-4");
    break;
    case "friday":
        console.log("Day-5");
    break;

    case "saturday":
        console.log("Day-6");
    break;

    case "sunday":
        console.log("Day-7");
    break;

    default:
        console.log("Invalid Input")
        break;
}