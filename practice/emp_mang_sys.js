 function emp(id,name,dept,salary){
    this.id=id;
    this.name=name;
    this.dept=dept;
    this.salary=salary;
}

const empdb = {};

function empAdd(id,name,dept,salary){
    const employee = new emp(id,name,dept,salary,);
    empdb[id] = employee;
    console.log("Employee :"+id);
}

function getAllemp(){
   const empl = Object.values(empdb);
   empl.forEach((x)=>{
    console.log(`${x.name},department:${x.dept},id:${x.id},salary:${salary}`);
   })
}

