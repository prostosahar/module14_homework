const parser = new DOMParser();

const xml = `
    <list>
      <student>
        <name lang="en">
          <first>Ivan</first>
          <second>Ivanov</second>
        </name>
        <age>35</age>
        <prof>teacher</prof>
      </student>
      <student>
        <name lang="ru">
          <first>Петр</first>
          <second>Петров</second>
        </name>
        <age>58</age>
        <prof>driver</prof>
      </student>
    </list>
`;

const xmlDOM = parser.parseFromString(xml, "text/xml");

const listNode = xmlDOM.querySelector("list");
const studentNodes = listNode.querySelectorAll("student");

const students = [];

studentNodes.forEach(student => {
    const nameNode = student.querySelector("name");
    const firstNode = nameNode.querySelector("first").textContent;
    const secondNode = nameNode.querySelector("second").textContent;
    const fullNameNode = `${firstNode} ${secondNode}`;
    const ageNode = Number(student.querySelector("age").textContent);
    const profNode = student.querySelector("prof").textContent;
    
    const langAttr = nameNode.getAttribute("lang");
    
    students.push({
        name: fullNameNode,
        age: ageNode,
        prof: profNode,
        lang: langAttr
    });
});

const result = {
    list: students
};

console.log(result);