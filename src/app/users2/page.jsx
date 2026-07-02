import UserList from '@/components/UserList';
import react, { Suspense, use } from 'react'

const usersPromise = fetch('http://localhost:8000/users').then(res=> res.json());
// 2nd methode
const getUsers = async()=>{
    const  res =await fetch('http://localhost:8000/users')
    const e = await res.json();
    return e;
    console.log(e);
};


const Users2Page = async() =>{
    // const users =await use(usersPromise);
    const userPromise =  getUsers();
    return(
        <div>
            <h2>this is Users2 pge</h2>

            <Suspense fallback={<div>Loading...</div>}>
                <UserList userPromise={userPromise}/>
            </Suspense>

             
        </div>
    );
};
export default Users2Page;

 