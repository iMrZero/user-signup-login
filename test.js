const login = [
  {
    user: {
      name: "ahmed",
      email: "a@g.com",
      pass: "*****",
    },
  },
];
const textToObject = JSON.stringify(login);
const parse = JSON.parse(textToObject);

console.log(typeof login);
console.log(typeof parse);
console.log(textToObject);
console.log(parse);
