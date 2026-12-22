function User(name,email){
    this.name=name
    this.email=email
}
User.prototype.login = function(){
    console.log(this.name + ", " + this.email + ": Logged in")
}

function Student(name,email,rollNo){
    User.call(this,name,email)
    this.rollNo = rollNo
}

Student.prototype = Object.create(User.prototype)
Student.prototype.costructor = Student
Student.prototype.registerEvent = function(eventName){
    console.log(this.name, this.email ,"Registered for the event",eventName)
}

function Organizer(name,email,department){
    User.call(this,name,email)
    this.department = department
}

Organizer.prototype = Object.create(User.prototype)
Organizer.prototype.constructor = Organizer

Organizer.prototype.createEvent = function (eventName){
    console.log(eventName,"Event Created")
}

const student1 = new Student("Santhosh", "sg10062006@gmail.com", "05GJ");
const organizer1 = new Organizer("Rahul", "rahul@gmail.com", "Computer Science");

student1.login();
student1.registerEvent("Hackathon");

organizer1.login();
organizer1.createEvent("Tech Fest");