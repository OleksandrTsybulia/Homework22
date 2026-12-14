const employees = [
  {
    id: 1,
    name: "Oliver James",
    age: 29,
    department: "Development",
    isActive: true,
    projects: ["Website", "Mobile App", "API"],
    salary: 3500,
    skills: ["JavaScript", "React", "Node.js"],
    hobbies: ["football", "reading"],
    worksRemotely: true,
    experience: 5,
  },
  {
    id: 2,
    name: "Emma Wilson",
    age: 25,
    department: "Design",
    isActive: true,
    projects: ["Mobile App", "Brand Identity"],
    salary: 2800,
    skills: ["Figma", "Photoshop"],
    hobbies: ["painting", "photography", "traveling"],
    worksRemotely: false,
    experience: 3,
  },
  {
    id: 3,
    name: "Noah Brown",
    age: 34,
    department: "Development",
    isActive: false,
    projects: ["API", "CRM System", "Website"],
    salary: 4200,
    skills: ["Python", "SQL", "Docker"],
    hobbies: ["gaming", "chess"],
    worksRemotely: true,
    experience: 9,
  },
  {
    id: 4,
    name: "Ava Taylor",
    age: 27,
    department: "Marketing",
    isActive: true,
    projects: ["Brand Identity", "Social Media"],
    salary: 3100,
    skills: ["SEO", "Google Ads"],
    hobbies: ["reading", "yoga"],
    worksRemotely: true,
    experience: 4,
  },
  {
    id: 5,
    name: "Liam Martin",
    age: 31,
    department: "Finance",
    isActive: true,
    projects: ["Budget Planning", "CRM System"],
    salary: 3900,
    skills: ["Excel", "Accounting"],
    hobbies: ["cycling", "football"],
    worksRemotely: false,
    experience: 7,
  },
  {
    id: 6,
    name: "Sophia White",
    age: 24,
    department: "Design",
    isActive: false,
    projects: ["Website", "Mobile App"],
    salary: 2500,
    skills: ["Figma", "Illustrator"],
    hobbies: ["photography", "drawing", "reading"],
    worksRemotely: true,
    experience: 2,
  },
  {
    id: 7,
    name: "Lucas Anderson",
    age: 28,
    department: "Marketing",
    isActive: true,
    projects: ["Social Media", "Email Campaign"],
    salary: 3300,
    skills: ["SEO", "Analytics"],
    hobbies: ["gaming", "traveling"],
    worksRemotely: false,
    experience: 5,
  },
  {
    id: 8,
    name: "Mia Thompson",
    age: 32,
    department: "Development",
    isActive: true,
    projects: ["API", "CRM System"],
    salary: 4500,
    skills: ["JavaScript", "TypeScript", "React"],
    hobbies: ["yoga", "reading", "cycling"],
    worksRemotely: true,
    experience: 8,
  },
];

/*1. Перевірка умов (every() та some())*/

const employeesAge = employees.every((employees) => employees.age > 20);
console.log(employeesAge);

const employeesSalary = employees.some(({ salary }) => salary > 4000);
console.log(employeesSalary);

const employeesSkills = employees.every(
  (employee) => employee.skills.length > 0,
);
console.log(employeesSkills);

const employeesExperience = employees.some(
  (employee) => employee.experience > 5 && !employee.isActive,
);
console.log(employeesExperience);

/*2. Робота з масивами (flatMap(), flat(), map() та join())*/

const skills = employees.flatMap(({ skills }) => skills);
console.log(skills);

const projects = employees.flatMap(({ projects }) => projects);
console.log(projects);

const hobbies = employees.flatMap(({ hobbies }) => hobbies);
console.log(hobbies);

const uniqueHobbies = hobbies.filter(
  (hobby, index) => hobbies.indexOf(hobby) === index,
);
console.log(uniqueHobbies);

const employeesDescript = employees.map((employee) => {
  return `${employee.name} : ${employee.skills.join(" , ")}`;
});
console.log(employeesDescript);

const workersSkills = employees.map(({ skills }) => skills);
console.log(workersSkills.flat(1));

/*3. Пошук (findIndex())*/

const hightSalary = employees.findIndex(({ salary }) => salary > 3500);
console.log(hightSalary);

const active = employees.findIndex(({ isActive }) => !isActive);
console.log(active);

const department = employees.findIndex(
  ({ department }) => department === "Design",
);
console.log(department);

/*4. Сортування (toSorted())*/
const ageDiff = employees.toSorted((a, b) => a.age - b.age);
console.log(ageDiff);

const salaryDiff = employees.toSorted((a, b) => b.salary - a.salary);
console.log(salaryDiff);

const alphabet = employees.toSorted((a, b) => a.name.localeCompare(b.name));
console.log(alphabet);

const experienceDiff = employees.toSorted(
  (a, b) => a.experience - b.experience,
);
console.log(experienceDiff);

/*5. Обчислення та групування (reduce())*/
const salarySumm = employees.reduce((acc, item) => acc + item.salary, 0);
console.log(salarySumm);

const activeEmployers = employees.reduce((acc, { isActive, name }) => {
  if (isActive) {
    acc.push(name);
  }
  return acc;
}, []);
console.log(activeEmployers);

const salaryActive = employees
  .filter((employee) => employee.isActive)
  .reduce((sum, item) => sum + item.salary, 0);
console.log(salaryActive);

const employeesGroup = employees.reduce(
  (acc, { worksRemotely, name }) => {
    if (worksRemotely) {
      acc.remote.push(name);
    } else {
      acc.office.push(name);
    }
    return acc;
  },
  {
    remote: [],
    office: [],
  },
);
console.log(employeesGroup);

const employeesDepartment = employees.reduce((acc, item) => {
  if (!acc[item.department]) {
    acc[item.department] = [];
  }
  acc[item.department].push(item.name);
  return acc;
}, {});
console.log(employeesDepartment);

const employeesDepartmentCount = employees.reduce((acc, employee) => {
  acc[employee.department] = (acc[employee.department] || 0) + 1;

  return acc;
}, {});

console.log(employeesDepartmentCount);

/*6. Комбінування методів масивів*/

const inActiveEmployers = employees
  .filter((employee) => !employee.isActive && employee.experience > 3)
  .map((employee) => employee.name)
  .toSorted((a, b) => a.localeCompare(b));

console.log(inActiveEmployers);

const developmentWorkers = employees
  .filter(
    (employee) =>
      employee.department === "Development" && employee.experience >= 5,
  )
  .map((employee) => employee.name)
  .toSorted((a, b) => a.localeCompare(b));

console.log(developmentWorkers);

const departmentSkills = employees
  .filter((employee) => employee.department === "Development")
  .flatMap((employee) => employee.skills);
console.log(departmentSkills);

const employeesProjects = employees
  .filter((employee) => employee.isActive)
  .flatMap((employee) => employee.projects)
  .filter((project, index, array) => {
    return array.indexOf(project) === index;
  });

console.log(employeesProjects);
