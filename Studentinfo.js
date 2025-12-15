const dateofBirth= "12/12/1980"
const getStudentName = () =>
{
    return "Empire" 
}
const getCampusName = () =>
{
    return ("UNBC Campus")
}
exports.getName=getStudentName
exports.Location=getCampusName
exports.dob=dateofBirth

exports.Studentegrade=(marks)=>
{
    if (marks>50 && marks <70) return ("B grade")
        else
    return ("A grade")
}
