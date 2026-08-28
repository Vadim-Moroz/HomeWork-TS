type User ={
    id: string;
    name: string;
    username: string;
    email: string;
}
const container:User[]= await foobar<User[]>('https://jsonplaceholder.typicode.com/users');
console.log(container);

async function foobar<SomeType>(url: string): Promise<SomeType> {
    return fetch(url)
        .then(response => response.json())
        .then(users => {
            return users as SomeType;
        });
}

