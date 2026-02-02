// Parte 2

// Ejercicio 1

// const peticionPost = async (userId) => {
// fetch('http://localhost:3000/posts/', {
//     method: 'POST',
//     body: JSON.stringify({
//         title: 'Cristiano Ronaldo',
//         body: 'Jugador de futbol',
//         userId: userId,
//     }),
//     headers: {
//         'Content-type': 'application/json; charset=UTF-8',
//     },
//     })
//     .then((response) => response.json())
//     .then((json) => console.log(json));
// }

// peticionPost(7);


// Ejercicio 2

// const peticionPost = async (postId) => {
// fetch('http://localhost:3000/comments/', {
//     method: 'POST',
//     body: JSON.stringify({
//         postId: postId ,
//         name: "Comentario 87",
//         body: "Se realizo el ejercicio y es muy buena idea"
//     }),
//     headers: {
//         'Content-type': 'application/json; charset=UTF-8',
//     },
//     })
//     .then((response) => response.json())
//     .then((json) => console.log(json));
// }

// peticionPost(3)