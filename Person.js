class student { 
constructor(name, location, age, email) { 
this.name = name; 
this.location = location;
this.age = age; 
this.email = email; 
} 
 
getPersonInfo() { 
return{ 
Name: this.name, 
Location: this.location,
Age: this.age, 
Email: this.email} 
 
} 
} 
 
module.exports = student; 