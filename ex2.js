const json = `
    {
     "list": [
      {
       "name": "Petr",
       "age": "20",
       "prof": "mechanic"
      },
      {
       "name": "Vova",
       "age": "60",
       "prof": "pilot"
      }
     ]
    }
`;

const data = JSON.parse(json);

const list = data.list;

const peoples = [];

list.forEach(people => {
    const nameNode = people.name;
    const ageNode = people.age;
    const profNode = people.prof;
    
    peoples.push({
        name: nameNode,
        age: ageNode,
        prof: profNode
    });
});

const result = ({
   list: peoples 
});

console.log(result);