// Parte 3

// Ejercicio 1

//     const peticionPut = async (PostId) => {
//         fetch(`http://localhost:3000/posts/${PostId}`, {
//     method: 'PUT',
//     body: JSON.stringify(  {
//     id: 2,
//     PostId: PostId,
//     title: "SPA (Single Page Application )",
//     body: "Como crear un vanilla"
//     }),
//     headers: {
//         'Content-type': 'application/json; charset=UTF-8',
//     },
//     })
//     .then((response) => response.json())
//     .then((json) => console.log(json));
// }

// peticionPut(2);

// Ejercicio 2

//     const peticionPut = async () => {
//         fetch(`http://localhost:3000/posts/2`, {
//     method: 'PATCH',
//     body: JSON.stringify(  {
//     title: "Programacion WEB",

//     }),
//     headers: {
//         'Content-type': 'application/json; charset=UTF-8',
//     },
//     })
//     .then((response) => response.json())
//     .then((json) => console.log(json));
// }

// peticionPut();