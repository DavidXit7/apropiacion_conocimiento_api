// Ejercicio 5

// Ejercicio 1

// const peticionGetInfoEliminada = async (id) => {
//     let list = await fetch(`http://localhost:3000/posts/${id}`)
//     let data = await list.json()
//     console.log(data);
// }

// peticionGetInfoEliminada(1)

// Ejercicio 2

const peticionGeneral = async () => {

    let users = await fetch(`http://localhost:3000/users/`)
    let dataUsers = await users.json()
    
    let posts = await fetch(`http://localhost:3000/posts/`)
    let postsUsers = await posts.json()

    let comments = await fetch(`http://localhost:3000/comments/`)
    let commentsUsers = await comments.json()

    // console.log(dataUsers.lenght);
    // console.log(postsUsers);
    // console.log(commentsUsers);
    
        for (let i = 0; i < dataUsers.length; i++) {
        console.log(`Usuario: ${dataUsers[i].name}`);
        for (let j = 0; j < postsUsers.length; j++) {
            if(postsUsers[j].userId === dataUsers[i].id){
                console.log(`  Post: ${postsUsers[j].title}`);
                for (let k = 0; k < commentsUsers.length; k++) {
                    if(commentsUsers[k].postId === postsUsers[j].id){
                        console.log(`    Comentario: ${commentsUsers[k].body}`);
                    }
                }
            }
        }
    }
}

peticionGeneral()